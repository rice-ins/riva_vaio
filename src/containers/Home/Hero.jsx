import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowForwardRounded,
  EventOutlined,
  PlaceOutlined,
} from '@mui/icons-material';
import Button from '@src/new-components/Button';
import ROUTE from '@src/constants/route';
import { COLOR } from '@src/styles/color';
import { VALUES } from './content';

// Mạng nút trang trí phía sau hero (tự vẽ, không mang thông tin).
const NODES = [
  [40, 60],
  [150, 30],
  [250, 95],
  [120, 150],
  [330, 40],
  [400, 130],
  [300, 200],
  [190, 250],
  [60, 240],
  [430, 250],
  [360, 320],
  [240, 350],
  [100, 340],
];

const EDGES = [
  [0, 1],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 4],
  [2, 5],
  [2, 6],
  [3, 6],
  [3, 7],
  [3, 8],
  [4, 5],
  [5, 6],
  [5, 9],
  [6, 7],
  [6, 10],
  [7, 8],
  [7, 11],
  [8, 12],
  [9, 10],
  [10, 11],
  [11, 12],
];

const ACCENT_NODES = [2, 6, 11];

const HeroNetwork = () => (
  <svg
    className="hero-network"
    viewBox="0 0 470 380"
    aria-hidden="true"
    focusable="false"
  >
    {EDGES.map(([from, to]) => (
      <line
        key={`${from}-${to}`}
        x1={NODES[from][0]}
        y1={NODES[from][1]}
        x2={NODES[to][0]}
        y2={NODES[to][1]}
        stroke={COLOR.secondary}
        strokeWidth="1.2"
        strokeOpacity="0.28"
      />
    ))}
    {NODES.map(([x, y], index) => {
      const accent = ACCENT_NODES.includes(index);
      return (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={accent ? 9 : 5}
          fill={accent ? COLOR.primary : COLOR.white}
          stroke={accent ? COLOR.primary : COLOR.secondary}
          strokeWidth="2"
          strokeOpacity={accent ? 1 : 0.55}
        />
      );
    })}
  </svg>
);

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{t('homeHeroEyebrow')}</p>
          <h1 id="home-hero-title" className="hero-title">
            {t('homeHeroTitleLead')}{' '}
            <span className="hero-title-accent">
              {t('homeHeroTitleAccent')}
            </span>
          </h1>
          <p className="hero-slogan">{t('pubSlogan')}</p>
          <p className="hero-lead">{t('homeHeroLead')}</p>

          <ul className="hero-meta">
            <li>
              <EventOutlined aria-hidden="true" />
              <span>{t('homeHeroDate')}</span>
            </li>
            <li>
              <PlaceOutlined aria-hidden="true" />
              <span>{t('homeHeroPlace')}</span>
            </li>
          </ul>

          <div className="hero-actions">
            <Button
              component={Link}
              to={ROUTE.LOOKUP}
              endIcon={<ArrowForwardRounded />}
            >
              {t('homeCtaLookup')}
            </Button>
            <Button component={Link} to={ROUTE.REGISTRATION} variant="outlined">
              {t('homeCtaRegister')}
            </Button>
            <Link className="hero-text-link" to={ROUTE.HANDBOOK}>
              {t('homeCtaHandbook')}
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <HeroNetwork />
          <div className="hero-ticket-shadow" aria-hidden="true" />
          <div className="hero-ticket">
            <div className="hero-ticket-main">
              <p className="hero-ticket-round">{t('homeTicketRound')}</p>
              <p className="hero-ticket-days">{t('homeTicketDays')}</p>
              <p className="hero-ticket-month">{t('homeTicketMonth')}</p>
              <p className="hero-ticket-place">{t('homeTicketPlace')}</p>
            </div>
            <div className="hero-ticket-stub">
              <dl className="hero-ticket-facts">
                <div>
                  <dt>118</dt>
                  <dd>{t('homeTicketCandidates')}</dd>
                </div>
                <div>
                  <dt>06</dt>
                  <dd>{t('homeTicketHours')}</dd>
                </div>
              </dl>
              <ul className="hero-ticket-values">
                {VALUES.map((value) => (
                  <li key={value}>{t(value)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
