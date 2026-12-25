import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion, XpRules } from '../core/types';
import { CsharpHighlight, SqlHighlight, inlineMarkdown } from './MarkdownRenderer';

interface QuizRunnerProps {
  moduleId: string;
  questions: QuizQuestion[];
  xp: XpRules;
  isCsharp: boolean;
  isJavascript?: boolean;
  isBlazor?: boolean;
  bestScorePct: number;
  onComplete: (moduleId: string, scorePct: number) => void;
  onJumpSectionRef: (ref: string) => void;
}

export function QuizRunner({
  moduleId,
  questions,
  xp,
  isCsharp,
  isJavascript,
  isBlazor,
  bestScorePct,
  onComplete,
  onJumpSectionRef,
}: QuizRunnerProps) {
  const [index, setIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // Per-question answer states
  const q = questions[index];
  const isAntiPattern = q?.type === 'sargability_antipattern' || q?.type === 'csharp_antipattern' || q?.type === 'blazor_antipattern';
  const [selectedMcq, setSelectedMcq] = useState<string | null>(null);
  const [orderIds, setOrderIds] = useState<string[]>(() =>
    q?.type === 'logical_order' ? [...q.items].reverse().map((it) => it.id) : []
  );
  const [matchingMap, setMatchingMap] = useState<Record<string, string>>({});
  const [antiVerdict, setAntiVerdict] = useState<'antipattern' | 'good' | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (moveFocus.current) {
      headingRef.current?.focus();
      moveFocus.current = false;
    }
  }, [index, finished]);

  const resetForQuestion = (nextQ?: QuizQuestion) => {
    setSubmitted(false);
    setIsCorrect(false);
    setSelectedMcq(null);
    setMatchingMap({});
    setAntiVerdict(null);
    if (nextQ?.type === 'logical_order') {
      // Deterministic non-trivial shuffle
      const ids = nextQ.items.map((it) => it.id);
      const rotated = [...ids.slice(2), ...ids.slice(0, 2)].reverse();
      setOrderIds(rotated);
    } else {
      setOrderIds([]);
    }
  };

  const restartQuiz = () => {
    moveFocus.current = true;
    setIndex(0);
    setCorrectCount(0);
    setFinished(false);
    resetForQuestion(questions[0]);
  };

  if (!q) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Aucun quiz configuré pour {moduleId}.
      </div>
    );
  }

  const moveOrder = (idx: number, dir: -1 | 1) => {
    if (submitted) return;
    const target = idx + dir;
    if (target < 0 || target >= orderIds.length) return;
    const next = [...orderIds];
    [next[idx], next[target]] = [next[target], next[idx]];
    setOrderIds(next);
  };

  const handleSubmit = () => {
    let ok = false;
    if (q.type === 'mcq') {
      ok = Boolean(q.options.find((o) => o.id === selectedMcq)?.correct);
    } else if (q.type === 'logical_order') {
      ok = q.expectedOrder.every((id, i) => orderIds[i] === id);
    } else if (q.type === 'matching') {
      ok = q.pairs.every((p) => matchingMap[p.leftId] === p.rightId);
    } else if (isAntiPattern) {
      ok = antiVerdict === q.verdict;
    }

    setIsCorrect(ok);
    setSubmitted(true);
    if (ok) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    moveFocus.current = true;
    if (index + 1 >= questions.length) {
      const pct = Math.round((correctCount / questions.length) * 100);
      setFinished(true);
      onComplete(moduleId, pct);
    } else {
      const nextIdx = index + 1;
      setIndex(nextIdx);
      resetForQuestion(questions[nextIdx]);
    }
  };

  const canSubmit =
    !submitted &&
    ((q.type === 'mcq' && selectedMcq !== null) ||
      q.type === 'logical_order' ||
      (q.type === 'matching' && q.pairs.every((pair) => Boolean(matchingMap[pair.leftId]))) ||
      (isAntiPattern && antiVerdict !== null));

  if (finished) {
    const scorePct = Math.round((correctCount / questions.length) * 100);
    const passed = scorePct >= 75;
    return (
      <div className="surface quiz-card reveal">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              passed ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
            }`}
          >
            {passed ? <Award className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
          </div>
          <div>
            <h2 ref={headingRef} tabIndex={-1} className="text-xl font-bold tracking-tight">
              Quiz {moduleId} terminé · {scorePct} % ({correctCount}/{questions.length})
            </h2>
            <p className="text-sm text-slate-600">
              {passed
                ? scorePct === 100
                  ? `Sans-faute ! Jusqu’à ${xp.perfectQuiz} XP pour ce quiz.`
                  : `Seuil de 75 % atteint. Quiz réussi (+${xp.quiz} XP).`
                : 'Seuil requis : 75 %. Révisez les explications et réessayez.'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={restartQuiz}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Recommencer le quiz</span>
          </button>
        </div>
      </div>
    );
  }

  const answeredCount = index + Number(submitted);
  const progressPct = (answeredCount / questions.length) * 100;

  return (
    <div className="surface quiz-card reveal">
      <div className="quiz-progress-header">
        <div>
          <div className="course-kicker !text-violet-700">Quiz {moduleId} · Question {index + 1} sur {questions.length}</div>
          <p>Seuil de 75 % · Meilleur score {bestScorePct} % · Jusqu’à {xp.perfectQuiz} XP</p>
        </div>
        <span className="quiz-format">
          {q.type === 'mcq' && 'QCM'}
          {q.type === 'logical_order' && 'Ordonnancement logique'}
          {q.type === 'matching' && 'Appariement'}
          {q.type === 'sargability_antipattern' && 'Diagnostic SARGability'}
          {q.type === 'csharp_antipattern' && 'Diagnostic C#'}
          {q.type === 'blazor_antipattern' && 'Diagnostic Blazor'}
        </span>
      </div>
      <div className="quiz-meter" role="progressbar" aria-label="Questions répondues"
        aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answeredCount}>
        <span style={{ width: `${progressPct}%` }} />
      </div>

      <div className="quiz-question reveal" key={q.id}>
        <h2 ref={headingRef} tabIndex={-1}>{isJavascript ? inlineMarkdown(q.prompt) : q.prompt}</h2>

        {/* MCQ */}
        {q.type === 'mcq' && (
          <div className="mt-4 space-y-2">
            {q.options.map((opt) => {
              const chosen = selectedMcq === opt.id;
              let cls = 'border-slate-200 bg-white hover:border-blue-400';
              if (submitted && opt.correct) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
              else if (submitted && chosen && !opt.correct) cls = 'border-rose-500 bg-rose-50 text-rose-900';
              else if (chosen) cls = 'border-blue-600 bg-blue-50 text-blue-900';

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  aria-pressed={chosen}
                  onClick={() => setSelectedMcq(opt.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${cls}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold uppercase">
                    {opt.id}
                  </span>
                  <span>{isJavascript ? inlineMarkdown(opt.label) : opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Logical Order */}
        {q.type === 'logical_order' && (
          <div className="mt-4 space-y-2">
            {orderIds.map((id, idx) => {
              const item = q.items.find((it) => it.id === id)!;
              const correctSlot = submitted && q.expectedOrder[idx] === id;
              return (
                <div
                  key={id}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-sm ${
                    submitted
                      ? correctSlot
                        ? 'border-emerald-400 bg-emerald-50'
                        : 'border-rose-400 bg-rose-50'
                      : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-700 text-xs font-bold text-white tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="font-medium text-slate-800">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={submitted || idx === 0}
                      onClick={() => moveOrder(idx, -1)}
                      aria-label="Monter"
                      className="rounded border border-slate-200 bg-white p-1 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={submitted || idx === orderIds.length - 1}
                      onClick={() => moveOrder(idx, 1)}
                      aria-label="Descendre"
                      className="rounded border border-slate-200 bg-white p-1 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Matching */}
        {q.type === 'matching' && (
          <div className="mt-4 space-y-2.5">
            {q.pairs.map((p) => {
              const val = matchingMap[p.leftId] || '';
              const ok = submitted && val === p.rightId;
              return (
                <div
                  key={p.leftId}
                  className={`grid items-center gap-3 rounded-xl border p-3 sm:grid-cols-12 ${
                    submitted
                      ? ok
                        ? 'border-emerald-400 bg-emerald-50'
                        : 'border-rose-400 bg-rose-50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="text-sm font-semibold text-slate-900 sm:col-span-5">{p.left}</div>
                  <select
                    disabled={submitted}
                    value={val}
                    aria-label={p.left}
                    onChange={(e) =>
                      setMatchingMap((prev) => ({ ...prev, [p.leftId]: e.target.value }))
                    }
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 sm:col-span-7"
                  >
                    <option value="">— Choisir la correspondance —</option>
                    {(isCsharp || isJavascript || isBlazor ? [...q.pairs.slice(1), q.pairs[0]] : q.pairs).map((opt) => (
                      <option key={opt.rightId} value={opt.rightId}>
                        {opt.right}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        )}

        {/* Anti-pattern / SARGability */}
        {isAntiPattern && (
          <div className="mt-4 space-y-3">
            <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs text-slate-100">
              <code>{q.type !== 'sargability_antipattern' ? <CsharpHighlight code={q.snippetCode} /> : <SqlHighlight code={q.snippetSql} />}</code>
            </pre>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                disabled={submitted}
                onClick={() => setAntiVerdict('antipattern')}
                aria-pressed={antiVerdict === 'antipattern'}
                className={`rounded-xl border p-3 text-sm font-semibold transition-colors ${
                  antiVerdict === 'antipattern'
                    ? 'border-rose-600 bg-rose-50 text-rose-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-rose-300'
                }`}
              >
                ✕ Anti-pattern{isAntiPattern && q.type === 'sargability_antipattern' ? ' / Non-SARGable' : ''}
              </button>
              <button
                type="button"
                disabled={submitted}
                onClick={() => setAntiVerdict('good')}
                aria-pressed={antiVerdict === 'good'}
                className={`rounded-xl border p-3 text-sm font-semibold transition-colors ${
                  antiVerdict === 'good'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                }`}
              >
                ✓ Bonne pratique {isBlazor ? 'Blazor' : isCsharp ? 'C#' : 'T-SQL'}
              </button>
            </div>
            {submitted && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                <div className="mb-1 text-xs font-semibold text-emerald-800">
                  {q.verdict === 'good' && (isCsharp || isBlazor) ? 'Exemple validé' : 'Réécriture recommandée'}
                </div>
                <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-xs text-emerald-200">
                  <code>{q.type !== 'sargability_antipattern' ? <CsharpHighlight code={q.correctedCode} /> : <SqlHighlight code={q.correctedSql} />}</code>
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Feedback Banner */}
        {submitted && (
          <div className="mt-5 space-y-3 reveal">
            <div
              role="status"
              className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold ${
                isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-rose-300 bg-rose-50 text-rose-800'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0" />
              )}
              <span>{isCorrect ? 'Exact ! Bonne réponse.' : 'À revoir — consultez l’explication ci-dessous.'}</span>
            </div>

            <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-950">
              <div className="mb-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-violet-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Explication pédagogique
                </span>
                <button
                  type="button"
                  onClick={() => onJumpSectionRef(q.sectionRef)}
                  className="rounded bg-white px-2 py-0.5 font-mono text-xs font-semibold text-violet-700 shadow-2xs hover:bg-violet-100"
                >
                  Voir §{q.sectionRef}
                </button>
              </div>
              <p className="leading-relaxed">{isJavascript ? inlineMarkdown(q.explanation) : q.explanation}</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Buttons */}
      <div className="quiz-actions">
        {!submitted ? (
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Valider la réponse
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            {index + 1 >= questions.length ? 'Voir le bilan du quiz' : 'Question suivante →'}
          </button>
        )}
      </div>
    </div>
  );
}
