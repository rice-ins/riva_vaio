import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  CheckRounded,
  CloseRounded,
  NorthEastRounded,
} from '@mui/icons-material';
import PublicPageHeader from '@src/new-components/PublicPageHeader';
import PublicNotice from '@src/new-components/PublicNotice';
import PublicChannelLink from '@src/new-components/PublicChannelLink';
import { OFFICIAL_CHANNELS } from '@src/services/publicInfo';
import usePageTitle from '@src/hooks/usePageTitle';
import DownloadBlock from './DownloadBlock';
import {
  SECTIONS,
  LETTER,
  PROGRAMME_DAYS,
  CLOSING_ITEMS,
  VENUE_ZONES,
  FACTS,
  FIELDS,
  RULES_DO,
  RULES_DONT,
  CHECKLISTS,
  AWARDS,
} from './content';
import { StyledHandbook } from './index.style';

const DOWNLOAD_ID = SECTIONS[SECTIONS.length - 1].id;

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Section = ({ id, index, title, lead, children }) => (
  <section id={id} className="hb-section" aria-labelledby={`${id}-title`}>
    <p className="hb-section-number" aria-hidden="true">
      {String(index + 1).padStart(2, '0')}
    </p>
    <h2 id={`${id}-title`} className="hb-section-title" tabIndex={-1}>
      {title}
    </h2>
    {lead && <p className="hb-section-lead">{lead}</p>}
    {children}
  </section>
);

const Handbook = () => {
  const { t } = useTranslation();
  usePageTitle(t('pubDocTitle', { page: t('hbDocTitle') }));
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const [checked, setChecked] = useState({});
  const navRef = useRef(null);

  const scrollToSection = (id, smooth) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto',
      block: 'start',
    });
  };

  // Mở trang kèm hash (ví dụ từ trang chủ: /so-tay#chuong-trinh) thì cuộn tới
  // mục đó sau khi nội dung đã render.
  useEffect(() => {
    const id = decodeURIComponent((hash || '').replace('#', ''));
    if (id && SECTIONS.some((section) => section.id === id))
      scrollToSection(id, false);
  }, [hash]);

  // Đánh dấu mục đang đọc trên thanh điều hướng.
  useEffect(() => {
    if (typeof window.IntersectionObserver !== 'function') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  // Trên di động thanh điều hướng cuộn ngang: giữ mục đang đọc trong tầm nhìn.
  useEffect(() => {
    const list = navRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const link = list.querySelector(`[data-section="${activeId}"]`);
    if (!link) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    if (typeof list.scrollTo === 'function')
      list.scrollTo({
        left,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    else list.scrollLeft = left;
  }, [activeId]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    window.history.replaceState(null, '', `#${id}`);
    scrollToSection(id, true);
    const target = document.getElementById(`${id}-title`);
    if (target) target.focus({ preventScroll: true });
  };

  const toggleCheck = (key) =>
    setChecked((current) => ({ ...current, [key]: !current[key] }));

  const sectionProps = (index) => ({
    id: SECTIONS[index].id,
    index,
  });

  return (
    <StyledHandbook>
      <PublicPageHeader
        eyebrow={t('hbEyebrow')}
        title={t('hbTitle')}
        description={t('hbDescription')}
      >
        <ul className="hb-header-facts">
          <li>{t('homeHeroDate')}</li>
          <li>{t('homeTicketPlace')}</li>
          <li>{t('hbHeaderFact')}</li>
        </ul>
      </PublicPageHeader>

      <div className="hb-layout">
        <nav className="hb-nav" aria-label={t('hbNavLabel')}>
          <p className="hb-nav-title">{t('hbNavLabel')}</p>
          <ol className="hb-nav-list" ref={navRef}>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  data-section={section.id}
                  className={`hb-nav-link ${
                    activeId === section.id ? 'hb-nav-link-active' : ''
                  }`}
                  aria-current={activeId === section.id ? 'true' : undefined}
                  onClick={(event) => handleNavClick(event, section.id)}
                >
                  {t(section.nav)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="hb-content">
          <Section
            {...sectionProps(0)}
            title={t('hbWelcomeTitle')}
            lead={t('hbWelcomeLead')}
          >
            <figure className="hb-letter">
              <blockquote>
                <p className="hb-letter-greeting">{t('hbLetterGreeting')}</p>
                {LETTER.map((paragraph) => (
                  <p key={paragraph}>{t(paragraph)}</p>
                ))}
              </blockquote>
              <figcaption>{t('pubOrganisingCommittee')}</figcaption>
            </figure>
          </Section>

          <Section
            {...sectionProps(1)}
            title={t('hbProgrammeTitle')}
            lead={t('hbProgrammeLead')}
          >
            {PROGRAMME_DAYS.map((day) => (
              <article key={day.key} className="hb-day">
                <header className="hb-day-head">
                  <p className="hb-day-date">
                    <span>{day.date}</span>
                    <span className="hb-day-weekday">{t(day.weekday)}</span>
                  </p>
                  <h3 className="hb-day-title">{t(day.title)}</h3>
                  {day.summary && (
                    <p className="hb-day-summary">{t(day.summary)}</p>
                  )}
                </header>
                <ol className="hb-rows">
                  {day.rows.map((row) => (
                    <li
                      key={row.text}
                      className={`hb-row ${row.highlight ? 'hb-row-main' : ''}`}
                    >
                      <span className="hb-row-time">
                        {row.timeIsKey ? t(row.time) : row.time}
                      </span>
                      <span className="hb-row-text">{t(row.text)}</span>
                    </li>
                  ))}
                </ol>
                <PublicNotice tone="warning" className="hb-note">
                  <p>{t(day.note)}</p>
                </PublicNotice>
              </article>
            ))}

            <article className="hb-day hb-day-closing">
              <header className="hb-day-head">
                <p className="hb-day-date">
                  <span>10.01.2027</span>
                  <span className="hb-day-weekday">{t('hbDay2Weekday')}</span>
                </p>
                <h3 className="hb-day-title">{t('hbClosingTitle')}</h3>
                <p className="hb-day-summary">{t('hbClosingSummary')}</p>
              </header>
              <ul className="hb-bullets">
                {CLOSING_ITEMS.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
              <PublicNotice tone="info" className="hb-note">
                <p>{t('hbClosingNote')}</p>
              </PublicNotice>
            </article>
          </Section>

          <Section
            {...sectionProps(2)}
            title={t('hbVenueTitle')}
            lead={t('hbVenueLead')}
          >
            <ol className="hb-zones">
              {VENUE_ZONES.map((zone, index) => (
                <li key={zone.key} className="hb-zone">
                  <span className="hb-zone-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="hb-zone-title">{t(zone.title)}</h3>
                    <p className="hb-zone-text">{t(zone.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <PublicNotice tone="info" className="hb-note">
              <p>{t('hbVenueNote')}</p>
            </PublicNotice>
          </Section>

          <Section {...sectionProps(3)} title={t('hbFactsTitle')}>
            <dl className="hb-facts">
              {FACTS.map((fact) => (
                <div key={fact.key} className="hb-fact">
                  <dt>{t(fact.title)}</dt>
                  <dd>{t(fact.text)}</dd>
                </div>
              ))}
            </dl>
            <PublicNotice tone="info" className="hb-note">
              <p>{t('hbFactsNote')}</p>
            </PublicNotice>
          </Section>

          <Section
            {...sectionProps(4)}
            title={t('hbFieldsTitle')}
            lead={t('hbFieldsLead')}
          >
            <ol className="hb-fields">
              {FIELDS.map((field) => {
                const name = t(field.name);
                return (
                  <li key={field.no} className="hb-field">
                    <span className="hb-field-number" aria-hidden="true">
                      {field.no}
                    </span>
                    <span className="hb-field-text">
                      <span className="hb-field-name">{name}</span>
                      {name !== field.english && (
                        <span className="hb-field-english" lang="en">
                          {field.english}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
          </Section>

          <Section {...sectionProps(5)} title={t('hbRulesTitle')}>
            <div className="hb-rules">
              <div className="hb-rule-card hb-rule-do">
                <h3 className="hb-rule-title">{t('hbDoTitle')}</h3>
                <ul className="hb-rule-list">
                  {RULES_DO.map((rule) => (
                    <li key={rule}>
                      <CheckRounded aria-hidden="true" />
                      <span>{t(rule)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hb-rule-card hb-rule-dont">
                <h3 className="hb-rule-title">{t('hbDontTitle')}</h3>
                <ul className="hb-rule-list">
                  {RULES_DONT.map((rule) => (
                    <li key={rule}>
                      <CloseRounded aria-hidden="true" />
                      <span>{t(rule)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <PublicNotice tone="warning" className="hb-note">
              <p>{t('hbRulesNote1')}</p>
              <p>{t('hbRulesNote2')}</p>
            </PublicNotice>
          </Section>

          <Section
            {...sectionProps(6)}
            title={t('hbChecklistTitle')}
            lead={t('hbChecklistLead')}
          >
            <div className="hb-checklists">
              {CHECKLISTS.map((list) => (
                <fieldset key={list.key} className="hb-checklist">
                  <legend>{t(list.title)}</legend>
                  {list.items.map((item) => (
                    <label
                      key={item}
                      htmlFor={`hb-check-${item}`}
                      className="hb-check"
                    >
                      <input
                        id={`hb-check-${item}`}
                        type="checkbox"
                        checked={Boolean(checked[item])}
                        onChange={() => toggleCheck(item)}
                      />
                      <span className="hb-check-box" aria-hidden="true">
                        <CheckRounded />
                      </span>
                      <span className="hb-check-text">{t(item)}</span>
                    </label>
                  ))}
                </fieldset>
              ))}
            </div>
            <PublicNotice tone="warning" className="hb-note">
              <p>{t('hbChecklistNote')}</p>
            </PublicNotice>
          </Section>

          <Section {...sectionProps(7)} title={t('hbAwardsTitle')}>
            <div className="hb-awards">
              <div className="hb-award-card">
                <h3 className="hb-card-title">{t('hbCertificateTitle')}</h3>
                <p className="hb-card-text">{t('hbCertificateText')}</p>
                <ul className="hb-award-tiers">
                  {AWARDS.map((award) => (
                    <li key={award}>{t(award)}</li>
                  ))}
                </ul>
              </div>
              <div className="hb-award-card hb-award-team">
                <h3 className="hb-card-title">{t('hbTeamTitle')}</h3>
                <p className="hb-team-numbers">
                  <span>
                    <strong>02</strong> {t('hbTeamTeams')}
                  </span>
                  <span>
                    <strong>08</strong> {t('hbTeamCandidates')}
                  </span>
                </p>
                <p className="hb-card-text">{t('hbTeamText')}</p>
              </div>
            </div>
            <div className="hb-iaio">
              <p className="hb-iaio-eyebrow">{t('hbIaioEyebrow')}</p>
              <h3 className="hb-iaio-title">{t('hbIaioTitle')}</h3>
              <p className="hb-iaio-place">{t('hbIaioPlace')}</p>
              <p className="hb-iaio-text">{t('hbIaioText')}</p>
              <p className="hb-iaio-text">{t('hbIaioPath')}</p>
            </div>
          </Section>

          <Section
            {...sectionProps(8)}
            title={t('hbChannelsTitle')}
            lead={t('hbChannelsLead')}
          >
            <ul className="hb-channels">
              {OFFICIAL_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.key}>
                    <PublicChannelLink channel={channel} className="hb-channel">
                      <Icon className="hb-channel-icon" aria-hidden="true" />
                      <span className="hb-channel-text">
                        <span className="hb-channel-label">
                          {t(channel.label)}
                        </span>
                        <span className="hb-channel-value">
                          {channel.value}
                        </span>
                      </span>
                      {channel.external && (
                        <NorthEastRounded
                          className="hb-channel-external"
                          aria-hidden="true"
                        />
                      )}
                    </PublicChannelLink>
                  </li>
                );
              })}
            </ul>
            <p className="hb-thanks">{t('hbThanks')}</p>
            <p className="hb-disclaimer">{t('pubDisclaimer')}</p>
          </Section>

          <DownloadBlock id={DOWNLOAD_ID} />
        </div>
      </div>
    </StyledHandbook>
  );
};

export default Handbook;
