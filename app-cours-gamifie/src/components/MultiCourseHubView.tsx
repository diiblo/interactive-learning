import { ArrowRight, BookOpen, CheckCircle2, Code2, Database, Layers } from 'lucide-react';
import type { SiblingCourse } from '../core/types';

interface MultiCourseHubViewProps {
  courses: SiblingCourse[];
  onOpenCourse: (id: string) => void;
}

export function MultiCourseHubView({ courses, onOpenCourse }: MultiCourseHubViewProps) {
  const orderedCourses = [...courses.filter((course) => course.active), ...courses.filter((course) => !course.active)];

  return (
    <div className="app-width page-stack">
      <section className="course-hero catalog-hero" aria-labelledby="catalog-title">
        <div className="course-hero-copy">
          <div className="course-kicker"><Layers size={16} aria-hidden="true" /> {courses.length} formations</div>
          <h1 id="catalog-title">Catalogue des formations</h1>
          <p>Ouvrez un parcours pour reprendre votre progression.</p>
        </div>
      </section>

      <div className="catalog-grid">
        {orderedCourses.map((course) => {
          const Icon = course.active ? (course.provider === 'sql-tsql' || course.id === 'ssis') ? Database : (course.id === 'immobilier' || course.id === 'bourse-etf' || course.id === 'software-architect' || course.id === 'schopenhauer' || course.id === 'repartie' || course.id === 'rhetorique-60j' || course.id === 'ayez-le-dernier-mot' || course.id === 'critical-thinking' || course.id === 'francais-100j' || course.id === 'anglais-methode-choc') ? BookOpen : Code2 : BookOpen;
          return (
            <article key={course.id} className="surface catalog-card" data-active={course.active}>
              <div className="flex items-start justify-between gap-2">
                <span className="catalog-icon"><Icon size={22} aria-hidden="true" /></span>
                {course.active ? (
                  <span className="state-pill bg-emerald-50 text-emerald-700">
                    <CheckCircle2 size={14} aria-hidden="true" /> Disponible
                  </span>
                ) : (
                  <span className="state-pill bg-slate-100 text-slate-600">À venir</span>
                )}
              </div>
              <h2>{course.name}</h2>
              <p>{course.markdownFiles} fichiers Markdown · Famille {course.family}</p>
              <dl className="catalog-details">
                <div><dt>Dossier</dt><dd><code>{course.dir}/</code></dd></div>
                <div><dt>Adaptateur</dt><dd><code>{course.adapter}</code></dd></div>
                <div><dt>Moteur</dt><dd><code>{course.provider}</code></dd></div>
              </dl>
              {course.active && (
                <button type="button" className="catalog-action" onClick={() => onOpenCourse(course.id)}>
                  Ouvrir le parcours {course.provider === 'sql-tsql' ? 'T-SQL' : course.id === 'csharp' ? 'C#' : course.id === 'blazor' ? 'Blazor' : course.id === 'ssis' ? 'SSIS' : course.id === 'immobilier' ? 'Immobilier' : course.id === 'bourse-etf' ? 'Bourse & ETF' : course.id === 'anglais-methode-choc' ? 'Anglais Choc' : course.id === 'francais-100j' ? 'Français 100j' : course.id === 'critical-thinking' ? 'Pensée Critique' : course.id === 'ayez-le-dernier-mot' ? 'Éloquence' : course.id === 'rhetorique-60j' ? 'Rhétorique 60j' : course.id === 'repartie' ? 'Répartie' : course.id === 'schopenhauer' ? 'Dialectique' : course.id === 'software-architect' ? 'Software Architect' : 'JavaScript'} <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
