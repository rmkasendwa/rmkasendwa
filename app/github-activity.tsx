'use client';
import { useEffect, useState } from 'react';
import './github-activity.css';

type Day = { date: string; contributionCount: number; contributionLevel: string };
type Activity = {
  calendar: { totalContributions: number; weeks: { contributionDays: Day[] }[] };
  repositories: number;
  pullRequests: number;
};
type Translate = (en: string, fr: string, de: string, es: string, da: string, sv: string) => string;

export default function GithubActivity({ tr }: { tr: Translate }) {
  const [activity, setActivity] = useState<Activity | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github-activity', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Unavailable');
        return response.json();
      })
      .then((data) => {
        if (!controller.signal.aborted && data?.calendar?.weeks?.length) setActivity(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  if (!activity) return null;
  return (
    <section className="reference-section section-wrap" id="engineering-activity">
      <div className="section-heading">
        <h2>
          {tr(
            'Always building.',
            'Toujours en création.',
            'Immer am Entwickeln.',
            'Siempre creando.',
            'Altid i gang med at bygge.',
            'Bygger alltid.',
          )}
        </h2>
        <p>
          {tr(
            'Open source, independent products and continuous experimentation.',
            'Open source, produits indépendants et expérimentation continue.',
            'Open Source, eigene Produkte und kontinuierliche Experimente.',
            'Código abierto, productos independientes y experimentación continua.',
            'Open source, selvstændige produkter og løbende eksperimenter.',
            'Öppen källkod, egna produkter och ständiga experiment.',
          )}
        </p>
      </div>
      <div className="github-activity-panel">
        <div className="github-activity-header">
          <strong>GitHub · @rmkasendwa</strong>
          <a href="https://github.com/rmkasendwa" target="_blank" rel="noopener noreferrer">
            {tr(
              'View profile',
              'Voir le profil',
              'Profil ansehen',
              'Ver perfil',
              'Se profil',
              'Visa profil',
            )}
          </a>
        </div>
        <>
          <div className="github-activity-stats">
            {[
              [
                activity.calendar.totalContributions,
                tr(
                  'Contributions',
                  'Contributions',
                  'Beiträge',
                  'Contribuciones',
                  'Bidrag',
                  'Bidrag',
                ),
              ],
              [
                activity.repositories,
                tr(
                  'Public repositories',
                  'Dépôts publics',
                  'Öffentliche Repositories',
                  'Repositorios públicos',
                  'Offentlige repositories',
                  'Offentliga repositorier',
                ),
              ],
              [activity.pullRequests, 'Pull requests'],
            ].map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div
            className="github-calendar-scroll"
            tabIndex={0}
            aria-label="GitHub contribution calendar"
          >
            <div className="github-calendar">
              {activity.calendar.weeks.map((week, index) => (
                <div className="github-calendar-week" key={index}>
                  {week.contributionDays.map((day) => (
                    <span
                      key={day.date}
                      style={{ gridRow: new Date(day.date + 'T00:00:00Z').getUTCDay() + 1 }}
                      data-level={day.contributionLevel}
                      title={day.date + ': ' + day.contributionCount}
                      aria-label={day.date + ': ' + day.contributionCount}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="github-activity-footer">
            <span>
              {tr(
                'Activity over the past year',
                'Activité sur un an',
                'Aktivität im letzten Jahr',
                'Actividad del último año',
                'Aktivitet det seneste år',
                'Aktivitet det senaste året',
              )}
            </span>
            <span className="github-calendar-legend">
              {tr('Less', 'Moins', 'Weniger', 'Menos', 'Mindre', 'Mindre')}
              {[
                'NONE',
                'FIRST_QUARTILE',
                'SECOND_QUARTILE',
                'THIRD_QUARTILE',
                'FOURTH_QUARTILE',
              ].map((level) => (
                <i key={level} data-level={level} />
              ))}
              {tr('More', 'Plus', 'Mehr', 'Más', 'Mere', 'Mer')}
            </span>
          </div>
        </>
      </div>
    </section>
  );
}
