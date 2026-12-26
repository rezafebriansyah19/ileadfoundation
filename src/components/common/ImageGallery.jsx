import { useState } from 'react';
import { Expand } from 'lucide-react';
import Modal from '@/components/common/Modal';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './ImageGallery.module.css';

function ImageGallery({ items = [] }) {
  const { pick } = useLocalizedValue();
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <div className={styles.grid}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.tile}
            onClick={() => setSelectedItem(item)}
            aria-label={pick(item.title)}
          >
            <img
              src={item.src}
              alt={pick(item.title)}
              className={styles.image}
              loading="lazy"
            />
            <div className={styles.overlay}>
              <Expand size={20} className={styles.zoomIcon} aria-hidden="true" />
              <span className={styles.tileTitle}>{pick(item.title)}</span>
            </div>
          </button>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem ? pick(selectedItem.title) : ''}
      >
        {selectedItem && (
          <div className={styles.lightbox}>
            <img
              src={selectedItem.src}
              alt={pick(selectedItem.title)}
              className={styles.lightboxImg}
            />
            <p className={styles.lightboxCaption}>{pick(selectedItem.caption)}</p>
          </div>
        )}
      </Modal>
    </>
  );
}

export default ImageGallery;
