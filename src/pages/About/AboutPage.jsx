import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  Landmark,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import heroAboutImg from '@/assets/2.jpeg';
import identityImg from '@/assets/7.webp';
import storyImg from '@/assets/8.jpeg';
import objectivesImg from '@/assets/3.jpeg';
import { ROUTES } from '@/utils/constants';
import styles from './AboutPage.module.css';

const VALUE_ICONS = [ShieldCheck, Award, Globe2, Lightbulb];
const READINESS_ICONS = [Briefcase, Landmark, Building2];

function AboutPage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.about.title');

  const values = t('pages.about.values', { returnObjects: true }) || [];
  const objectives = t('pages.about.objectives', { returnObjects: true }) || [];
  const missions = t('home.visionMission.missions', { returnObjects: true }) || [];
  const readinessPillars =
    t('pages.about.readinessPillars', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('brand.fullName')}
        title={t('pages.about.title')}
        subtitle={t('pages.about.subtitle')}
        breadcrumbItems={[{ label: t('nav.about') }]}
        backgroundImage={heroAboutImg}
      />

      {/* Institutional Identity — Split Executive Layout */}
      <section className="section">
        <div className={`container ${styles.splitSection}`}>
          <div>
            <SectionHeader
              eyebrow={t('brand.name')}
              title={t('pages.about.introTitle')}
            />
            <p className={styles.prose}>{t('pages.about.introText')}</p>
            <Button to={ROUTES.PARTNERSHIP} variant="primary" size="md">
              <span>{t('actions.collaborate')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <div className={styles.imageFrame}>
            <img
              src={identityImg}
              alt={t('pages.about.introTitle')}
              className={styles.image}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Background & Founding Story — Split Reverse */}
      <section className={`section ${styles.grayBg}`}>
        <div className={`container ${styles.splitReverse}`}>
          <div className={styles.imageFrame}>
            <img
              src={storyImg}
              alt={t('pages.about.historyTitle')}
              className={styles.image}
              loading="lazy"
            />
          </div>
          <div>
            <SectionHeader
              eyebrow={t('home.founders.eyebrow')}
              title={t('pages.about.historyTitle')}
            />
            <p className={styles.prose}>{t('pages.about.historyText')}</p>
            <Button to={ROUTES.FOUNDERS} variant="outline" size="md">
              <span>{t('home.founders.cta')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className={`section ${styles.visionMissionBg}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('home.visionMission.eyebrow')}
            title={t('home.visionMission.title')}
            align="center"
          />
          <div className={styles.vmGrid}>
            <div className={styles.visionCard}>
              <div className={styles.vmIcon}>
                <Compass size={24} aria-hidden="true" />
              </div>
              <h3 className={styles.vmTitle}>{t('home.visionMission.visionTitle')}</h3>
              <p className={styles.vmText}>{t('home.visionMission.visionText')}</p>
            </div>

            <div className={styles.missionCard}>
              <div className={styles.vmIcon}>
                <ShieldCheck size={24} aria-hidden="true" />
              </div>
              <h3 className={styles.vmTitle}>{t('home.visionMission.missionTitle')}</h3>
              <ul className={styles.missionList}>
                {Array.isArray(missions) &&
                  missions.map((item) => (
                    <li key={item} className={styles.missionItem}>
                      <CheckCircle2
                        size={17}
                        className={styles.checkIcon}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Sector Collaboration Readiness (Corporate, Government & Private Institutions) */}
      <section className={`section ${styles.readinessSection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.about.readinessEyebrow')}
            title={t('pages.about.readinessTitle')}
            subtitle={t('pages.about.readinessSubtitle')}
            align="center"
            light
          />
          <div className={styles.readinessGrid}>
            {Array.isArray(readinessPillars) &&
              readinessPillars.map((pillar, idx) => {
                const IconComp = READINESS_ICONS[idx % READINESS_ICONS.length];
                return (
                  <article key={pillar.title} className={styles.readinessCard}>
                    <div className={styles.readinessIcon}>
                      <IconComp size={22} aria-hidden="true" />
                    </div>
                    <h3 className={styles.readinessTitle}>{pillar.title}</h3>
                    <p className={styles.readinessDesc}>{pillar.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      {/* Organizational Values */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('brand.name')}
            title={t('pages.about.valuesTitle')}
            align="center"
          />
          <div className={styles.valuesGrid}>
            {Array.isArray(values) &&
              values.map((val, idx) => {
                const IconComp = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <article key={val.title} className={styles.valueCard}>
                    <div className={styles.valueIcon}>
                      <IconComp size={20} aria-hidden="true" />
                    </div>
                    <h3 className={styles.valueTitle}>{val.title}</h3>
                    <p className={styles.valueDesc}>{val.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      {/* Core Objectives — Split Visual */}
      <section className={`section ${styles.grayBg}`}>
        <div className={`container ${styles.splitSection}`}>
          <div>
            <SectionHeader title={t('pages.about.objectivesTitle')} />
            <ul className={styles.objectivesList}>
              {Array.isArray(objectives) &&
                objectives.map((obj) => (
                  <li key={obj} className={styles.objectiveItem}>
                    <CheckCircle2
                      size={18}
                      className={styles.checkIcon}
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
            </ul>
          </div>
          <div className={styles.imageFrame}>
            <img
              src={objectivesImg}
              alt={t('pages.about.objectivesTitle')}
              className={styles.image}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CTASection
        variant="navy"
        title={t('home.partnershipCta.title')}
        description={t('home.partnershipCta.description')}
        primaryAction={{
          label: t('home.partnershipCta.button'),
          to: ROUTES.PARTNERSHIP,
        }}
        secondaryAction={{
          label: t('actions.contactUs'),
          to: ROUTES.CONTACT,
        }}
      />
    </div>
  );
}

export default AboutPage;
