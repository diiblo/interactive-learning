import { Award, BookOpen, Code2, Database, Flame, Layers, Map, LibraryBig } from 'lucide-react';
import type { BadgeDef, CourseId, RankDef, SiblingCourse } from '../core/types';

export type ActiveScreen = 'tree' | 'lesson' | 'challenge' | 'hub';

interface TopbarProps {
  activeScreen: ActiveScreen;
  courseId: CourseId;
  courses: SiblingCourse[];
  onOpenCourse: (id: string) => void;
  usesSql: boolean;
  focusCourseSelect?: boolean;
  onNavigate: (screen: ActiveScreen) => void;
  totalXp: number;
  maxXp: number;
  rank: { current: RankDef; next: RankDef | null; pctToNext: number };
  streakDays: number;
  badges: BadgeDef[];
  sqlConnected: boolean;
  sqlPort?: number;
  onOpenAnnexes: () => void;
  onOpenBadges: () => void;
}

const SCREENS = [
  { id: 'tree', label: 'Parcours', icon: Map },
  { id: 'lesson', label: 'Leçon & Quiz', icon: BookOpen },
  { id: 'challenge', label: 'Défis', icon: Code2 },
  { id: 'hub', label: 'Multi-cours', icon: Layers },
] as const;

export function Topbar({
  activeScreen,
  courseId,
  courses,
  onOpenCourse,
  usesSql,
  focusCourseSelect,
  onNavigate,
  totalXp,
  maxXp,
  rank,
  streakDays,
  badges,
  sqlConnected,
  sqlPort,
  onOpenAnnexes,
  onOpenBadges,
}: TopbarProps) {
  const unlockedBadges = badges.filter((badge) => badge.unlocked).length;
  const xpLabel = `${totalXp.toLocaleString('fr-FR')} / ${(rank.next?.minXp ?? maxXp).toLocaleString('fr-FR')} XP`;
  const rankLabel = `Rang ${rank.current.level} · ${rank.current.name}`;
  const BrandIcon = usesSql || courseId === 'ssis' ? Database : (courseId === 'immobilier' || courseId === 'bourse-etf' || courseId === 'software-architect' || courseId === 'schopenhauer' || courseId === 'repartie' || courseId === 'rhetorique-60j' || courseId === 'ayez-le-dernier-mot' || courseId === 'critical-thinking' || courseId === 'francais-100j' || courseId === 'anglais-methode-choc') ? BookOpen : Code2;
  const isJavascript = courseId === 'javascript';
  const language = courseId === 'anglais-methode-choc' ? 'Anglais Choc' : courseId === 'francais-100j' ? 'Français 100j' : courseId === 'critical-thinking' ? 'Pensée Critique' : courseId === 'rhetorique-60j' ? 'Rhétorique 60j' : courseId === 'ayez-le-dernier-mot' ? 'Éloquence' : courseId === 'repartie' ? 'Répartie' : courseId === 'schopenhauer' ? 'Dialectique' : courseId === 'software-architect' ? 'Software Architect' : courseId === 'bourse-etf' ? 'Bourse & ETF' : courseId === 'immobilier' ? 'Immobilier' : courseId === 'ssis' ? 'SSIS' : courseId === 'blazor' ? 'Blazor' : isJavascript ? 'JavaScript' : 'C#';
  const courseLabel = usesSql ? 'MS SQL Server & T-SQL' : courseId === 'csharp' ? 'C# & .NET' : language;
  const interactiveLabel = isJavascript ? 'JS · Sandbox navigateur' : `${language} · Mode interactif`;
  const sqlLabel = sqlConnected ? `SQL Server · ${sqlPort ?? 1433}` : 'SQL Server hors ligne';

  return (
    <header className="topbar">
      <div className="app-width topbar-inner">
        <button type="button" className="topbar-brand" onClick={() => onNavigate('tree')} aria-label={`${courseLabel}, parcours`}>
          <span className="topbar-mark"><BrandIcon size={19} aria-hidden="true" /></span>
          <span className="topbar-brand-text">
            <strong>{usesSql ? 'MS SQL Server' : courseLabel}</strong>
            <span>Formation {usesSql ? 'T-SQL' : language}</span>
          </span>
        </button>

        <nav className="topbar-nav" aria-label="Navigation principale">
          {SCREENS.map(({ id, label: name, icon: Icon }) => {
            const label = id === 'challenge' ? `${name} ${usesSql ? 'SQL' : language}` : name;
            return (
            <button type="button" key={id} onClick={() => onNavigate(id)}
              aria-current={activeScreen === id ? 'page' : undefined} aria-label={label} title={label}>
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </button>
            );
          })}
        </nav>

        <div className="topbar-status">
          <select className="topbar-course-select" aria-label="Cours actif" value={courseId} autoFocus={focusCourseSelect}
            onChange={(event) => onOpenCourse(event.target.value)} title={courseLabel}>
            {courses.map((course) => <option key={course.id} value={course.id}>
              {course.provider === 'sql-tsql' ? 'T-SQL' : course.id === 'javascript' ? 'JavaScript' : course.id === 'ssis' ? 'SSIS' : course.id === 'immobilier' ? 'Immobilier' : course.id === 'bourse-etf' ? 'Bourse & ETF' : course.id === 'anglais-methode-choc' ? 'Anglais Choc' : course.id === 'francais-100j' ? 'Français 100j' : course.id === 'critical-thinking' ? 'Pensée Critique' : course.id === 'ayez-le-dernier-mot' ? 'Éloquence' : course.id === 'rhetorique-60j' ? 'Rhétorique 60j' : course.id === 'repartie' ? 'Répartie' : course.id === 'schopenhauer' ? 'Dialectique' : course.id === 'software-architect' ? 'Software Architect' : course.name}
            </option>)}
          </select>
          <div className="topbar-xp" title={`${rankLabel} — ${xpLabel}`}>
            <div className="xp-ring" role="progressbar" aria-label={rankLabel}
              aria-valuenow={rank.pctToNext} aria-valuetext={xpLabel}
              style={{ background: `conic-gradient(var(--brand) ${rank.pctToNext}%, #e2e8f0 0)` }}>
              <span aria-hidden="true">{rank.current.level}</span>
            </div>
            <div className="topbar-xp-text">
              <strong>{rank.current.name}</strong>
              <span>{xpLabel}</span>
            </div>
            <span className="topbar-xp-compact" aria-hidden="true">{totalXp.toLocaleString('fr-FR')} XP</span>
          </div>
          <span title="Série quotidienne (gel week-end inclus)" className="topbar-chip topbar-streak"
            aria-label={`Série de ${streakDays} jours`}>
            <Flame size={16} aria-hidden="true" /> <span>{streakDays} j</span>
          </span>
          <button type="button" className="topbar-chip topbar-badges" onClick={onOpenBadges}
            aria-label={`Badges, ${unlockedBadges} sur ${badges.length} débloqués`} title="Progression et badges">
            <Award size={17} aria-hidden="true" /> <span>{unlockedBadges}/{badges.length}</span>
          </button>
          <button type="button" className="topbar-chip topbar-annexes" onClick={onOpenAnnexes}
            aria-label="Annexes de référence" title={usesSql ? 'Annexes A–H et Docker' : 'Ressources et laboratoires'}>
            <LibraryBig size={16} aria-hidden="true" /> <span>Annexes</span>
          </button>
          {usesSql ? <span className="topbar-chip topbar-sql" data-connected={sqlConnected}
            title={sqlLabel} role="status" aria-label={sqlLabel}>
            <span className="sql-dot" aria-hidden="true" />
            <span className="sql-label">{sqlLabel}</span>
            <span className="sql-label-compact" aria-hidden="true">SQL {sqlConnected ? 'actif' : 'arrêté'}</span>
          </span> : <span className="topbar-chip topbar-sql" data-sandbox={isJavascript || undefined} role="status" aria-label={interactiveLabel}
            title={interactiveLabel}>
            <Code2 size={15} aria-hidden="true" />
            <span className="sql-label">{interactiveLabel}</span>
            <span className="sql-label-compact" aria-hidden="true">{isJavascript ? 'JS' : language}</span>
          </span>}
        </div>
      </div>
    </header>
  );
}
