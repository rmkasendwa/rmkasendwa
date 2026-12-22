'use client';

import { useTranslation } from '@/i18n/provider';

import { useEffect, useState } from 'react';
import './github-activity.css';

const countFormat = new Intl.NumberFormat('en-US');

type Day = { date: string; contributionCount: number; contributionLevel: string };

type Activity = {
  calendar: { totalContributions: number; weeks: { contributionDays: Day[] }[] };
  repositories: number;
  pullRequests: number;
};

export default function GithubActivity() {
  const { t } = useTranslation();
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
        <h2>{t('activity.title')}</h2>
        <p>{t('activity.intro')}</p>
      </div>

      <div className="github-activity-panel">
        <div className="github-activity-header">
          <strong>GitHub · @rmkasendwa</strong>
          <a href="https://github.com/rmkasendwa" target="_blank" rel="noopener noreferrer">
            {t('activity.profile')}
          </a>
        </div>
        <>
          <div className="github-activity-stats">
            {(
              [
                [activity.calendar.totalContributions, t('activity.contributions')],
                [activity.repositories, t('activity.repositories')],
                [activity.pullRequests, t('social.requests')],
              ] as const
            ).map(([value, label]) => (
              <div key={label}>
                <strong>{countFormat.format(value)}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="github-calendar-scroll" tabIndex={0} aria-label={t('activity.calendar')}>
            <div className="github-calendar">
              {activity.calendar.weeks.map((week, index) => (
                <div className="github-calendar-week" key={index}>
                  {week.contributionDays.map((day) => (
                    <span
                      key={day.date}
                      style={{ gridRow: new Date(day.date + 'T00:00:00Z').getUTCDay() + 1 }}
                      data-level={day.contributionLevel}
                      title={day.date + ': ' + countFormat.format(day.contributionCount)}
                      aria-label={day.date + ': ' + countFormat.format(day.contributionCount)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="github-activity-footer">
            <span>{t('activity.year')}</span>
            <span className="github-calendar-legend">
              {t('activity.less')}
              {[
                'NONE',
                'FIRST_QUARTILE',
                'SECOND_QUARTILE',
                'THIRD_QUARTILE',
                'FOURTH_QUARTILE',
              ].map((level) => (
                <i key={level} data-level={level} />
              ))}
              {t('activity.more')}
            </span>
          </div>
        </>
      </div>
    </section>
  );
}
