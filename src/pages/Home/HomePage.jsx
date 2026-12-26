import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import HeroSection from '@/components/sections/HeroSection';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import FocusAreaCard from '@/components/cards/FocusAreaCard';
import ProgramCard from '@/components/cards/ProgramCard';
import StatCard from '@/components/cards/StatCard';
import FounderCard from '@/components/cards/FounderCard';
import EventCard from '@/components/cards/EventCard';
import NewsCard from '@/components/cards/NewsCard';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import { foundationService } from '@/services/foundationService';
import introPhoto from '@/assets/8.jpeg';
import { ROUTES } from '@/utils/constants';
import styles from './HomePage.module.css';

const MotionDiv = motion.div;

function HomePage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.home.title');

  const { data: focusAreas } = useFoundationData(foundationService.getFocusAreas, []);
  const { data: programs } = useFoundationData(foundationService.getPrograms, []);
  const { data: stats } = useFoundationData(foundationService.getImpactStats, []);
  const { data: founders } = useFoundationData(foundationService.getFounders, []);
  const { data: events } = useFoundationData(foundationService.getEvents, []);
  const { data: news } = useFoundationData(foundationService.getNews, []);

  const missions = t('home.visionMission.missions', { returnObjects: true }) || [];
  const mainFounder = founders?.find((f) => f.isMainFounder);
  const coFounders = founders?.filter((f) => !f.isMainFounder) || [];

  return (
    <div>
      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Organization Introduction */}
      <section className="section">
        <div className={`container ${styles.introGrid}`}>
          <MotionDiv
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <SectionHeader
              eyebrow={t('home.intro.eyebrow')}
              title={t('home.intro.title')}
              subtitle={t('home.intro.description')}
            />
            <Button to={ROUTES.ABOUT} variant="outline" size="md">
              <span>{t('home.intro.cta')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </MotionDiv>

          <div className={styles.introImageWrap}>
            <img
              src={introPhoto}
              alt={t('brand.name')}
              className={styles.introImage}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 4. Vision & Mission */}
      <section className={`section ${styles.graySection}`}>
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
                        className={styles.missionCheck}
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

      {/* 5. Focus Areas */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionTopRow}>
            <SectionHeader
              eyebrow={t('home.focusAreas.eyebrow')}
              title={t('home.focusAreas.title')}
              subtitle={t('home.focusAreas.subtitle')}
            />
            <Button to={ROUTES.FOCUS_AREAS} variant="outline" size="md">
              {t('actions.viewAll')}
            </Button>
          </div>
          <div className={styles.gridThree}>
            {focusAreas?.map((area) => (
              <FocusAreaCard key={area.id} area={area} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Programs */}
      <section className={`section ${styles.graySection}`}>
        <div className="container">
          <div className={styles.sectionTopRow}>
            <SectionHeader
              eyebrow={t('home.programs.eyebrow')}
              title={t('home.programs.title')}
              subtitle={t('home.programs.subtitle')}
            />
            <Button to={ROUTES.PROGRAMS} variant="outline" size="md">
              {t('actions.viewAll')}
            </Button>
          </div>
          <div className={styles.gridThree}>
            {programs?.slice(0, 3).map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Impact Statistics */}
      <section className={`section ${styles.navySection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('home.impact.eyebrow')}
            title={t('home.impact.title')}
            subtitle={t('home.impact.subtitle')}
            align="center"
            light
          />
          <div className={styles.gridFour}>
            {stats?.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Founding Team Preview */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('home.founders.eyebrow')}
            title={t('home.founders.title')}
            subtitle={t('home.founders.subtitle')}
            align="center"
          />

          {mainFounder && (
            <div className={styles.mainFounderWrap}>
              <FounderCard founder={mainFounder} prominent showResponsibilities />
            </div>
          )}

          <div className={styles.gridThree}>
            {coFounders.map((founder) => (
              <FounderCard
                key={founder.id}
                founder={founder}
                showResponsibilities
              />
            ))}
          </div>

          <div className={styles.centerCta}>
            <Button to={ROUTES.FOUNDERS} variant="primary" size="lg">
              <span>{t('home.founders.cta')}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 9. Upcoming Events */}
      <section className={`section ${styles.graySection}`}>
        <div className="container">
          <div className={styles.sectionTopRow}>
            <SectionHeader
              eyebrow={t('home.events.eyebrow')}
              title={t('home.events.title')}
              subtitle={t('home.events.subtitle')}
            />
            <Button to={ROUTES.EVENTS} variant="outline" size="md">
              {t('actions.viewAll')}
            </Button>
          </div>
          <div className={styles.gridThree}>
            {events?.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Latest News */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionTopRow}>
            <SectionHeader
              eyebrow={t('home.news.eyebrow')}
              title={t('home.news.title')}
              subtitle={t('home.news.subtitle')}
            />
            <Button to={ROUTES.NEWS} variant="outline" size="md">
              {t('actions.viewAll')}
            </Button>
          </div>
          <div className={styles.gridThree}>
            {news?.slice(0, 3).map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. Partnership CTA */}
      <CTASection
        variant="navy"
        eyebrow={t('home.partnershipCta.eyebrow')}
        title={t('home.partnershipCta.title')}
        description={t('home.partnershipCta.description')}
        primaryAction={{
          label: t('home.partnershipCta.button'),
          to: ROUTES.PARTNERSHIP,
        }}
      />

      {/* 12. Contact CTA */}
      <CTASection
        variant="light"
        title={t('home.contactCta.title')}
        description={t('home.contactCta.description')}
        primaryAction={{
          label: t('home.contactCta.primary'),
          to: ROUTES.CONTACT,
        }}
        secondaryAction={{
          label: t('home.contactCta.secondary'),
          to: ROUTES.VOLUNTEER,
        }}
      />
    </div>
  );
}

export default HomePage;
