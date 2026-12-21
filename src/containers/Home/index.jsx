import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowForwardRounded, NorthEastRounded } from '@mui/icons-material';
import Button from '@src/new-components/Button';
import ROUTE from '@src/constants/route';
import usePageTitle from '@src/hooks/usePageTitle';
import PublicChannelLink from '@src/new-components/PublicChannelLink';
import { OFFICIAL_CHANNELS } from '@src/services/publicInfo';
import Hero from './Hero';
import { GUIDE, GOALS, STATS, JOURNEY, ORGANISERS, SCHEDULE } from './content';
import { StyledHome } from './index.style';

const SectionHeading = ({ id, eyebrow, title, description }) => (
  <div className="section-heading">
    <p className="section-eyebrow">{eyebrow}</p>
    <h2 id={id} className="section-title">
      {title}
    </h2>
    {description && <p className="section-description">{description}</p>}
  </div>
);

const twoDigits = (index) => String(index + 1).padStart(2, '0');

const Home = () => {
  const { t } = useTranslation();
  usePageTitle(t('pubDocTitleHome'));

  return (
    <StyledHome>
      <Hero />

      <section className="home-section" aria-labelledby="home-guide-title">
        <div className="home-container">
          <SectionHeading
            id="home-guide-title"
            eyebrow={t('homeGuideEyebrow')}
            title={t('homeGuideTitle')}
            description={t('homeGuideDescription')}
          />
          <ol className="guide-grid">
            {GUIDE.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.key} className="guide-card">
                  <div className="guide-card-top">
                    <span className="guide-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="guide-step" aria-hidden="true">
                      {twoDigits(index)}
                    </span>
                  </div>
                  <h3 className="guide-title">{t(item.title)}</h3>
                  <p className="guide-description">{t(item.description)}</p>
                  <Link className="guide-link" to={item.to}>
                    <span>{t(item.cta)}</span>
                    <ArrowForwardRounded aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="guide-note">{t('homeGuideNote')}</p>
        </div>
      </section>

      <section
        className="home-section home-section-white"
        aria-labelledby="home-about-title"
      >
        <div className="home-container about-layout">
          <div className="about-intro">
            <SectionHeading
              id="home-about-title"
              eyebrow={t('homeAboutEyebrow')}
              title={t('homeAboutTitle')}
            />
            <p className="about-text">{t('homeAboutText')}</p>
            <p className="about-note">{t('homeAboutNote')}</p>
          </div>
          <ol className="goal-list">
            {GOALS.map((goal, index) => (
              <li key={goal.key} className="goal-item">
                <span className="goal-number" aria-hidden="true">
                  {twoDigits(index)}
                </span>
                <div>
                  <h3 className="goal-title">{t(goal.title)}</h3>
                  <p className="goal-description">{t(goal.description)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-stats-title">
        <div className="home-container">
          <div className="stats-block">
            <h2 id="home-stats-title" className="stats-title">
              {t('homeStatsTitle')}
            </h2>
            <dl className="stats-grid">
              {STATS.map((stat) => (
                <div key={stat.key} className="stat-item">
                  <dt className="stat-label">{t(stat.label)}</dt>
                  <dd className="stat-value">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        className="home-section home-section-tight"
        aria-labelledby="home-journey-title"
      >
        <div className="home-container">
          <SectionHeading
            id="home-journey-title"
            eyebrow={t('homeJourneyEyebrow')}
            title={t('homeJourneyTitle')}
          />
          <ol className="journey-list">
            {JOURNEY.map((step) => (
              <li
                key={step.key}
                className={`journey-step ${
                  step.highlight ? 'journey-step-highlight' : ''
                }`}
              >
                <span className="journey-dot" aria-hidden="true" />
                <p className="journey-when">{t(step.when)}</p>
                <h3 className="journey-title">{t(step.title)}</h3>
                <p className="journey-description">{t(step.description)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="home-section home-section-white"
        aria-labelledby="home-org-title"
      >
        <div className="home-container">
          <SectionHeading
            id="home-org-title"
            eyebrow={t('homeOrgEyebrow')}
            title={t('homeOrgTitle')}
          />
          <ul className="org-list">
            {ORGANISERS.map((organiser) => (
              <li key={organiser.key} className="org-item">
                <p className="org-role">{t(organiser.role)}</p>
                <h3 className="org-name">{t(organiser.name)}</h3>
                {organiser.description && (
                  <p className="org-description">{t(organiser.description)}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-schedule-title">
        <div className="home-container schedule-layout">
          <div className="schedule-intro">
            <SectionHeading
              id="home-schedule-title"
              eyebrow={t('homeScheduleEyebrow')}
              title={t('homeScheduleTitle')}
              description={t('homeScheduleDescription')}
            />
            <Button
              component={Link}
              to={`${ROUTE.HANDBOOK}#chuong-trinh`}
              variant="outlined"
              endIcon={<ArrowForwardRounded />}
            >
              {t('homeScheduleCta')}
            </Button>
          </div>
          <ol className="schedule-list">
            {SCHEDULE.map((row) => (
              <li key={row.key} className="schedule-row">
                <p className="schedule-when">{t(row.when)}</p>
                <div className="schedule-body">
                  <p className="schedule-what">{t(row.what)}</p>
                  {row.time && <p className="schedule-time">{row.time}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="home-section home-section-last"
        aria-labelledby="home-contact-title"
      >
        <div className="home-container">
          <div className="contact-block">
            <SectionHeading
              id="home-contact-title"
              eyebrow={t('homeContactEyebrow')}
              title={t('homeContactTitle')}
              description={t('homeContactDescription')}
            />
            <ul className="contact-grid">
              {OFFICIAL_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.key}>
                    <PublicChannelLink
                      channel={channel}
                      className="contact-card"
                    >
                      <Icon className="contact-icon" aria-hidden="true" />
                      <span className="contact-text">
                        <span className="contact-label">
                          {t(channel.label)}
                        </span>
                        <span className="contact-value">{channel.value}</span>
                      </span>
                      {channel.external && (
                        <NorthEastRounded
                          className="contact-external"
                          aria-hidden="true"
                        />
                      )}
                    </PublicChannelLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </StyledHome>
  );
};

export default Home;
