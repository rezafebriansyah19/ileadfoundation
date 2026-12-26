import { useParams } from 'react-router-dom';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import Button from '@/components/common/Button';
import LoadingState from '@/components/common/LoadingState';
import EmptyState from '@/components/common/EmptyState';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';

function EventDetailPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.eventDetail.title');

  const { data: event, loading } = useFoundationData(
    () => foundationService.getEventBySlug(slug),
    [slug]
  );

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <LoadingState />
        </div>
      </section>
    );
  }

  if (!event) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState description={t('pages.eventDetail.notFound')} />
          <div style={{ marginTop: '1.5rem' }}>
            <Button to={ROUTES.EVENTS} variant="outline">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t('actions.backToList')}</span>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const agenda = pick(event.agenda);

  return (
    <div>
      <PageHero
        eyebrow={pick(event.registrationLabel)}
        title={pick(event.title)}
        subtitle={pick(event.summary)}
        breadcrumbItems={[
          { label: t('nav.events'), to: ROUTES.EVENTS },
          { label: pick(event.title) },
        ]}
        backgroundImage={event.image}
      />

      <section className="section">
        <div className="container">
          <div className={shared.detailLayout}>
            <div>
              <img
                src={event.image}
                alt={pick(event.title)}
                className={shared.detailImage}
              />
              <div className={shared.prose}>
                <p>{pick(event.description)}</p>
              </div>

              {Array.isArray(agenda) && (
                <div style={{ marginTop: '2rem' }}>
                  <h3>{t('pages.eventDetail.agenda')}</h3>
                  <ul className={shared.list}>
                    {agenda.map((item) => (
                      <li key={item} className={shared.listItem}>
                        <CalendarCheck size={16} color="#A6863E" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className={shared.metaBox}>
              <div className={shared.metaRow}>
                <span className={shared.metaLabel}>{t('pages.eventDetail.date')}</span>
                <span className={shared.metaValue}>{event.date}</span>
              </div>
              <div className={shared.metaRow}>
                <span className={shared.metaLabel}>{t('pages.eventDetail.time')}</span>
                <span className={shared.metaValue}>{event.time}</span>
              </div>
              <div className={shared.metaRow}>
                <span className={shared.metaLabel}>{t('pages.eventDetail.location')}</span>
                <span className={shared.metaValue}>{pick(event.location)}</span>
              </div>
              <div className={shared.metaRow}>
                <span className={shared.metaLabel}>{t('pages.eventDetail.status')}</span>
                <span className={shared.metaValue}>{pick(event.registrationLabel)}</span>
              </div>
              <Button to={ROUTES.CONTACT} variant="primary" size="md">
                {t('actions.contactUs')}
              </Button>
              <Button to={ROUTES.EVENTS} variant="outline" size="md">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{t('actions.backToList')}</span>
              </Button>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default EventDetailPage;
