import Button from '@/components/common/Button';
import styles from './CTASection.module.css';

function CTASection({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = 'navy',
}) {
  return (
    <section className={`section ${styles.section} ${styles[variant]}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h2 className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <div className={styles.actions}>
          {primaryAction && (
            <Button
              to={primaryAction.to}
              variant={variant === 'navy' ? 'gold' : 'primary'}
              size="lg"
            >
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              to={secondaryAction.to}
              variant={variant === 'navy' ? 'outlineLight' : 'outline'}
              size="lg"
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default CTASection;
