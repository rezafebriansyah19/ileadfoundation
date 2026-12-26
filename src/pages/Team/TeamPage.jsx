import {
  ArrowRight,
  Cpu,
  FileCheck2,
  Handshake,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import LoadingState from '@/components/common/LoadingState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroTeamImg from '@/assets/8.jpeg';
import { ROUTES } from '@/utils/constants';
import styles from './TeamPage.module.css';

const DIVISION_ICONS = [Scale, Layers, Cpu, Handshake];
const ASSURANCE_ICONS = [ShieldCheck, FileCheck2, Cpu];

function TeamPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.team.title');

  const { data: team, loading: teamLoading } = useFoundationData(
    foundationService.getTeamStructure,
    []
  );
  const { data: founders, loading: foundersLoading } = useFoundationData(
    foundationService.getFounders,
    []
  );

  const assuranceItems =
    t('pages.team.assuranceItems', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('brand.name')}
        title={t('pages.team.title')}
        subtitle={t('pages.team.subtitle')}
        breadcrumbItems={[{ label: t('nav.team') }]}
        backgroundImage={heroTeamImg}
      />

      {/* Core Leadership Strip */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.team.leadershipEyebrow')}
            title={t('pages.team.leadershipTitle')}
            subtitle={t('pages.team.leadershipSubtitle')}
            align="center"
          />

          {foundersLoading ? (
            <LoadingState />
          ) : (
            <div className={styles.leadershipGrid}>
              {founders?.map((founder) => (
                <article key={founder.id} className={styles.leaderCard}>
                  <div className={styles.leaderPhotoWrap}>
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className={styles.leaderPhoto}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.leaderBody}>
                    <h3 className={styles.leaderName}>{founder.name}</h3>
                    <p className={styles.leaderRole}>{pick(founder.role)}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className={styles.centerBtn}>
            <Button to={ROUTES.FOUNDERS} variant="outline" size="md">
              <span>{t('home.founders.cta')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Operational Divisions */}
      <section className={`section ${styles.graySection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.team.divisionsEyebrow')}
            title={t('pages.team.divisionsTitle')}
            subtitle={t('pages.team.divisionsSubtitle')}
          />

          {teamLoading ? (
            <LoadingState />
          ) : (
            <div className={styles.divisionsGrid}>
              {team?.map((member, idx) => {
                const IconComp = DIVISION_ICONS[idx % DIVISION_ICONS.length];
                return (
                  <article key={member.id} className={styles.divisionCard}>
                    <div className={styles.divisionIcon}>
                      <IconComp size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <span className={styles.divisionLabel}>
                        {pick(member.division)}
                      </span>
                      <h3 className={styles.divisionTitle}>{pick(member.role)}</h3>
                      <p className={styles.divisionDesc}>
                        {pick(member.description)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Governance Assurance for Institutional Partners */}
      <section className={`section ${styles.assuranceSection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.team.assuranceEyebrow')}
            title={t('pages.team.assuranceTitle')}
            align="center"
            light
          />
          <div className={styles.assuranceGrid}>
            {Array.isArray(assuranceItems) &&
              assuranceItems.map((item, idx) => {
                const IconComp = ASSURANCE_ICONS[idx % ASSURANCE_ICONS.length];
                return (
                  <article key={item.title} className={styles.assuranceCard}>
                    <div className={styles.assuranceIcon}>
                      <IconComp size={20} aria-hidden="true" />
                    </div>
                    <h3 className={styles.assuranceTitle}>{item.title}</h3>
                    <p className={styles.assuranceDesc}>{item.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      <CTASection
        variant="light"
        title={t('home.partnershipCta.title')}
        description={t('home.partnershipCta.description')}
        primaryAction={{ label: t('home.partnershipCta.button'), to: ROUTES.PARTNERSHIP }}
        secondaryAction={{ label: t('actions.joinVolunteer'), to: ROUTES.VOLUNTEER }}
      />
    </div>
  );
}

export default TeamPage;
