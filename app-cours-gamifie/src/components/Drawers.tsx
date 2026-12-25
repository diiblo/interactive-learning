import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Award, BookOpen, Download, Lock, Search, Upload, X } from 'lucide-react';
import type { BadgeDef, CourseId, CourseManifest, UserProgressState } from '../core/types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { parseProgress, SQL_COURSE_ID } from '../core/gamification';

function Dialog({ open, onClose, titleId, drawer = false, children }: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  drawer?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) dialog.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={`learn-dialog ${drawer ? 'reference-drawer' : 'badge-dialog'}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}

interface AnnexesDrawerProps {
  open: boolean;
  manifest: CourseManifest;
  progress: UserProgressState;
  activeTab: string;
  feedback?: ReactNode;
  onSelectTab: (id: string) => void;
  isAnnexLocked?: (id: string) => boolean;
  onToggleChecklist: (filePath: string, itemId: string, totalInFile: number) => void;
  onOpenTree: () => void;
  onClose: () => void;
  onJumpSectionRef: (ref: string) => void;
}

export function AnnexesDrawer({
  open,
  manifest,
  progress,
  activeTab,
  feedback,
  onSelectTab,
  isAnnexLocked,
  onToggleChecklist,
  onOpenTree,
  onClose,
  onJumpSectionRef,
}: AnnexesDrawerProps) {
  const isCsharp = manifest.courseId === 'csharp';
  const isJavascript = manifest.courseId === 'javascript';
  const isBlazor = manifest.courseId === 'blazor';
  const isSsis = manifest.courseId === 'ssis';
  const isImmobilier = manifest.courseId === 'immobilier';
  const isBourseEtf = manifest.courseId === 'bourse-etf';
  const isSoftwareArchitect = manifest.courseId === 'software-architect';
  const isSchopenhauer = manifest.courseId === 'schopenhauer';
  const isRhetorique60j = manifest.courseId === 'rhetorique-60j';
  const isRepartie = manifest.courseId === 'repartie';
  const isEloquence = manifest.courseId === 'ayez-le-dernier-mot';
  const isCriticalThinking = manifest.courseId === 'critical-thinking';
  const isFrancais100j = manifest.courseId === 'francais-100j';
  const isAnglaisChoc = manifest.courseId === 'anglais-methode-choc';
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const activeAnnex = [...manifest.annexes, ...manifest.references ?? []].find((a) => a.id === activeTab);
  const isDashboard = isCsharp && activeAnnex?.filePath === '01 - Tableau de bord.md';
  const dashboardStats = isDashboard ? [false, true].map((optional) => {
    const sections = manifest.modules.filter((mod) => Boolean(mod.optional) === optional).flatMap((mod) => mod.sections);
    const done = sections.filter((sec) => sec.subsections.some((sub) => {
      const validation = sub.checklists.find((item) => item.text.includes('#suivi-csharp-'));
      return validation && progress.checkedChecklistIds.includes(validation.id);
    })).length;
    return { label: optional ? 'Projets facultatifs' : 'Validations obligatoires', done, total: sections.length };
  }) : [];
  const filteredGlossary = manifest.glossary.filter((g) => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return true;
    return g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q);
  });

  return (
    <Dialog open={open} onClose={onClose} titleId="annexes-title" drawer>
      <div className="dialog-content">
        <div className="dialog-header">
          <span className="dialog-icon"><BookOpen size={22} aria-hidden="true" /></span>
          <div>
            <h2 id="annexes-title">Annexes de référence</h2>
            <p>{isCsharp ? 'C# · Ressources et laboratoires' : isJavascript ? 'JavaScript · Guides et ressources' : isBlazor ? 'Blazor · Guides et ressources' : isSsis ? 'SSIS · Guides et ressources' : isImmobilier ? 'Immobilier · Formules, fiscalité & checklists' : isBourseEtf ? 'Bourse & ETF · Glossaire, formules & routine' : isAnglaisChoc ? 'Anglais Choc · Verbes irréguliers, tableaux & expressions' : isFrancais100j ? 'Français 100j · Nouvelle orthographe, lexique & pièges' : isCriticalThinking ? 'Pensée Critique · Ressources et pratique' : isRhetorique60j ? 'Rhétorique 60j · Ressources et pratique' : isEloquence ? 'Éloquence · Argumentation et répliques' : isRepartie ? 'Répartie · Répliques et rebonds' : isSchopenhauer ? 'Dialectique · Stratagèmes et parades' : isSoftwareArchitect ? 'Software Architect · Modèles, MSAC & entretiens' : 'Annexes A–H et guide Docker'}</p>
          </div>
          <button type="button" onClick={onClose} className="dialog-close" aria-label="Fermer les annexes" autoFocus>
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        {isCsharp || isJavascript || isBlazor || isSsis || isImmobilier || isBourseEtf || isSoftwareArchitect || isSchopenhauer || isRepartie || isRhetorique60j || isEloquence || isCriticalThinking ? (
          <div className="dialog-tabs">
            <select className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm"
              aria-label="Choisir une annexe" value={activeTab} onChange={(event) => onSelectTab(event.target.value)}>
              {manifest.annexes.map((annex) => {
                const locked = isAnnexLocked?.(annex.id);
                return <option key={annex.id} value={annex.id} disabled={locked}>{locked && '🔒 '}{annex.title}</option>;
              })}
            </select>
          </div>
        ) : <div className="dialog-tabs" role="group" aria-label="Choisir une annexe">
          {manifest.annexes.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => onSelectTab(a.id)}
              aria-pressed={activeTab === a.id}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                activeTab === a.id
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              Annexe {a.id}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onSelectTab('DOCKER')}
            aria-pressed={activeTab === 'DOCKER'}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === 'DOCKER'
                ? 'bg-blue-700 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Docker
          </button>
        </div>}

        <div className="dialog-body" key={activeTab}>
          {activeTab === 'G' ? (
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  aria-label="Rechercher dans le glossaire"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Rechercher un terme T-SQL"
                  className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                {filteredGlossary.length === 0 && <p className="text-sm text-slate-600">Aucun terme ne correspond à la recherche.</p>}
                {filteredGlossary.map((g, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{g.term}</span>
                      {g.sectionRef && (
                        <button
                          type="button"
                          onClick={() => onJumpSectionRef(g.sectionRef!)}
                          className="rounded bg-violet-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-violet-700 hover:bg-violet-100"
                        >
                          §{g.sectionRef}
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-slate-600">{g.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : activeTab === 'DOCKER' ? (
            <MarkdownRenderer markdown={manifest.dockerNoteMd} onJumpSectionRef={onJumpSectionRef} />
          ) : activeAnnex ? (
            <>
              <MarkdownRenderer key={activeAnnex.id} markdown={activeAnnex.contentMd} filePath={activeAnnex.filePath}
                onJumpSectionRef={onJumpSectionRef} checkedChecklistIds={progress.checkedChecklistIds}
                onToggleChecklist={(id) => onToggleChecklist(activeAnnex.filePath, id, activeAnnex.checklists?.length ?? 0)} />
              {isDashboard && (
                <div className="mt-4 grid gap-3">
                  {dashboardStats.map(({ label, done, total }) => (
                    <div className="rounded-lg border border-slate-200 p-3" key={label}>
                      <div className="flex justify-between gap-2 text-sm font-semibold"><span>{label}</span><span>{done}/{total}</span></div>
                      <progress className="progress-meter" aria-label={label} value={done} max={total} />
                    </div>
                  ))}
                  <button type="button" className="catalog-action" onClick={onOpenTree}>Voir le parcours C#</button>
                </div>
              )}
              {activeAnnex.files && (
                <ul className="mt-4 grid gap-2">
                  {activeAnnex.files.map(({ filePath, text }) => <li key={filePath}>
                    <a className="wiki-link break-all" download={filePath.split('/').at(-1)}
                      href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`}>{filePath}</a>
                  </li>)}
                </ul>
              )}
            </>
          ) : null}
        </div>
      </div>
      {feedback}
    </Dialog>
  );
}

interface BadgesModalProps {
  open: boolean;
  courseId: CourseId;
  badges: BadgeDef[];
  progress: UserProgressState;
  onImportProgress: (next: UserProgressState) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function BadgesModal({
  open,
  courseId,
  badges,
  progress,
  onImportProgress,
  onResetProgress,
  onClose,
}: BadgesModalProps) {
  const [showNotes, setShowNotes] = useState(false);
  const notes = Object.entries(progress.learningNotes).sort(([, a], [, b]) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  const importVersion = useRef(0);
  useEffect(() => () => { importVersion.current++; }, []);

  const close = () => {
    importVersion.current++;
    setFeedback(null);
    setShowNotes(false);
    onClose();
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ ...progress, courseId }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progression-${courseId === SQL_COURSE_ID ? 'tsql' : courseId}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (!file) return;
    const version = ++importVersion.current;
    try {
      const raw = await file.text();
      if (version !== importVersion.current) return;
      onImportProgress(parseProgress(raw, courseId));
      setFeedback({ text: 'Progression importée.', error: false });
    } catch (error) {
      if (version !== importVersion.current) return;
      setFeedback({ text: error instanceof SyntaxError ? 'Le fichier de progression est illisible.' :
        error instanceof Error ? error.message : 'Import impossible.', error: true });
    }
  };

  return (
    <Dialog open={open} onClose={close} titleId="badges-title">
      <div className="dialog-content">
        <div className="dialog-header">
          <span className="badge-emblem" data-unlocked="true"><Award size={22} aria-hidden="true" /></span>
          <div>
            <h2 id="badges-title">Progression et badges</h2>
            <p>{badges.filter((badge) => badge.unlocked).length} sur {badges.length} débloqués</p>
          </div>
          <button type="button" onClick={close} className="dialog-close" aria-label="Fermer les badges" autoFocus>
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        <div className="flex gap-2 px-5 pt-4" role="group" aria-label="Vue de la progression">
          <button type="button" className="segmented-control px-3 py-1.5 aria-pressed:bg-blue-700 aria-pressed:text-white"
            aria-pressed={!showNotes} onClick={() => setShowNotes(false)}>Badges</button>
          <button type="button" className="segmented-control px-3 py-1.5 aria-pressed:bg-blue-700 aria-pressed:text-white"
            aria-pressed={showNotes} onClick={() => setShowNotes(true)}>Carnet d’apprentissage</button>
        </div>

        <div className={showNotes ? 'dialog-body space-y-3' : 'dialog-body badge-dialog-grid'}>
          {showNotes ? notes.length > 0 ? notes.map(([id, entry]) => (
            <article key={id} className="rounded-xl border border-slate-200 p-3">
              <h3 className="text-sm font-bold">{entry.title}</h3>
              <p className="mt-1 text-xs text-slate-600">{entry.moduleId} · <time dateTime={entry.updatedAt}>
                {new Date(entry.updatedAt).toLocaleDateString('fr-FR')}
              </time></p>
              <p className="mt-2 break-words text-sm text-slate-800">{entry.note}</p>
            </article>
          )) : <p className="text-sm text-slate-600">Les notes enregistrées après un défi apparaîtront ici.</p> : badges.map((badge) => (
            <article key={badge.id} className="badge-entry" data-unlocked={badge.unlocked}>
              <span className="badge-emblem" data-unlocked={badge.unlocked}>
                {badge.unlocked ? <Award size={20} aria-hidden="true" /> : <Lock size={17} aria-hidden="true" />}
              </span>
              <div>
                <h3>{badge.name}</h3>
                <p>{badge.description}</p>
                <small>{badge.category === 'module' ? 'Module' : 'Transversal'} · {badge.unlocked ? 'Débloqué' : 'Verrouillé'}</small>
              </div>
            </article>
          ))}
        </div>

        <div className="dialog-footer">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exporter JSON</span>
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5" />
              <span>Importer JSON</span>
              <input type="file" accept="application/json" onChange={handleImport} className="sr-only" />
            </label>
          </div>
          <button
            type="button"
            onClick={() => {
              importVersion.current++;
              onResetProgress();
              setFeedback({ text: 'Progression réinitialisée.', error: false });
            }}
            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            Réinitialiser ma progression
          </button>
          <div role="status" className={`w-full text-xs font-medium empty:hidden ${feedback?.error ? 'text-rose-700' : 'text-emerald-700'}`}>
            {feedback?.text}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
