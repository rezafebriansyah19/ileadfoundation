import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/common/Button';
import styles from './InquiryForm.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function InquiryForm({ fields = [], title }) {
  const { t } = useTranslation();

  const initialValues = fields.reduce((acc, f) => {
    acc[f.name] = '';
    return acc;
  }, {});

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    fields.forEach((field) => {
      const val = (values[field.name] || '').trim();
      if (field.required && !val) {
        nextErrors[field.name] = t('forms.errors.required');
      } else if (field.type === 'email' && val && !EMAIL_REGEX.test(val)) {
        nextErrors[field.name] = t('forms.errors.email');
      } else if (field.type === 'textarea' && val && val.length < 10) {
        nextErrors[field.name] = t('forms.errors.minLength');
      }
    });
    return nextErrors;
  };

  const handleChange = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className={styles.wrapper}>
      {title && <h3 className={styles.formTitle}>{title}</h3>}

      {submitted && (
        <div className={styles.successBox} role="status" aria-live="polite">
          <CheckCircle2 size={20} className={styles.successIcon} aria-hidden="true" />
          <div>
            <p className={styles.successTitle}>{t('forms.successTitle')}</p>
            <p className={styles.successText}>{t('forms.successMessage')}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        {fields.map((field) => {
          const errorMsg = errors[field.name];
          const inputId = `field-${field.name}`;

          return (
            <div key={field.name} className={styles.fieldGroup}>
              <label htmlFor={inputId} className={styles.label}>
                {t(field.labelKey)}
                {field.required && <span className={styles.required}> *</span>}
              </label>

              {field.type === 'select' ? (
                <select
                  id={inputId}
                  value={values[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={`${styles.input} ${errorMsg ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errorMsg)}
                >
                  <option value="">{t('forms.options.select')}</option>
                  {field.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {t(opt.labelKey)}
                    </option>
                  ))}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea
                  id={inputId}
                  rows={4}
                  value={values[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={`${styles.input} ${styles.textarea} ${errorMsg ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errorMsg)}
                />
              ) : (
                <input
                  id={inputId}
                  type={field.type || 'text'}
                  value={values[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={`${styles.input} ${errorMsg ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errorMsg)}
                />
              )}

              {errorMsg && (
                <span className={styles.errorText} role="alert">
                  {errorMsg}
                </span>
              )}
            </div>
          );
        })}

        <div className={styles.actions}>
          <Button type="submit" variant="primary" size="md">
            {t('actions.submit')}
          </Button>
          <Button type="button" variant="secondary" size="md" onClick={handleReset}>
            {t('actions.reset')}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default InquiryForm;
