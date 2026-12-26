import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import ImageGallery from '@/components/common/ImageGallery';
import LoadingState from '@/components/common/LoadingState';
import EmptyState from '@/components/common/EmptyState';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroGalleryImg from '@/assets/1.jpeg';
import shared from '@/styles/sharedPages.module.css';

function GalleryPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.gallery.title');

  const [selectedAlbum, setSelectedAlbum] = useState('all');
  const { data: gallery, loading } = useFoundationData(
    foundationService.getGallery,
    []
  );

  const filteredItems = useMemo(() => {
    if (!gallery?.items) return [];
    if (selectedAlbum === 'all') return gallery.items;
    return gallery.items.filter((item) => item.albumId === selectedAlbum);
  }, [gallery, selectedAlbum]);

  return (
    <div>
      <PageHero
        eyebrow={t('nav.gallery')}
        title={t('pages.gallery.title')}
        subtitle={t('pages.gallery.subtitle')}
        breadcrumbItems={[{ label: t('nav.gallery') }]}
        backgroundImage={heroGalleryImg}
      />

      <section className="section">
        <div className="container">
          {gallery?.albums && (
            <div className={shared.filterBar}>
              <div className={shared.filterPills}>
                {gallery.albums.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    className={`${shared.pill} ${selectedAlbum === album.id ? shared.pillActive : ''}`}
                    onClick={() => setSelectedAlbum(album.id)}
                  >
                    {pick(album.label)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading ? (
            <LoadingState />
          ) : filteredItems.length === 0 ? (
            <EmptyState />
          ) : (
            <ImageGallery items={filteredItems} />
          )}
        </div>
      </section>
    </div>
  );
}

export default GalleryPage;
