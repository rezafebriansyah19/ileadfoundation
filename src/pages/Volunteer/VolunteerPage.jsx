import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import InquiryForm from '@/components/forms/InquiryForm';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import heroVolunteerImg from '@/assets/3.jpeg';
import shared from '@/styles/sharedPages.module.css';

const VOLUNTEER_FIELDS = [
  { name: 'fullName', labelKey: 'forms.fields.fullName', type: 'text', required: true },
  { name: 'email', labelKey: 'forms.fields.email', type: 'email', required: true },
  { name: 'phone', labelKey: 'forms.fields.phone', type: 'tel', required: true },
  { name: 'city', labelKey: 'forms.fields.city', type: 'text', required: true },
  {
    name: 'interestArea',
    labelKey: 'forms.fields.interestArea',
    type: 'select',
    required: true,
    options: [
      { value: 'education', labelKey: 'forms.options.education' },
      { value: 'event', labelKey: 'forms.options.event' },
      { value: 'digital', labelKey: 'forms.options.digital' },
      { value: 'humanitarian', labelKey: 'forms.options.humanitarian' },
    ],
  },
  { name: 'message', labelKey: 'forms.fields.message', type: 'textarea', required: true },
];

function VolunteerPage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.volunteer.title');

  const pillars = t('pages.volunteer.pillars', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('nav.volunteer')}
        title={t('pages.volunteer.title')}
        subtitle={t('pages.volunteer.subtitle')}
        breadcrumbItems={[{ label: t('nav.volunteer') }]}
        backgroundImage={heroVolunteerImg}
      />

      <section className="section">
        <div className={`container ${shared.gridTwo}`} style={{ alignItems: 'start' }}>
          <div className={shared.cardBoxGray}>
            <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '1rem' }}>
              {t('pages.volunteer.pillarsTitle')}
            </h2>
            <ul className={shared.list}>
              {Array.isArray(pillars) &&
                pillars.map((item) => (
                  <li key={item} className={shared.listItem}>
                    <CheckCircle2 size={17} color="#A6863E" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </div>

          <InquiryForm
            title={t('pages.volunteer.formTitle')}
            fields={VOLUNTEER_FIELDS}
          />
        </div>
      </section>
    </div>
  );
}

export default VolunteerPage;
