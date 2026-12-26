import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PublicLayout from '@/layouts/PublicLayout';
import HomePage from '@/pages/Home/HomePage';
import AboutPage from '@/pages/About/AboutPage';
import FocusAreasPage from '@/pages/FocusAreas/FocusAreasPage';
import ProgramsPage from '@/pages/Programs/ProgramsPage';
import ProgramDetailPage from '@/pages/Programs/ProgramDetailPage';
import FoundersPage from '@/pages/Founders/FoundersPage';
import TeamPage from '@/pages/Team/TeamPage';
import NewsPage from '@/pages/News/NewsPage';
import NewsDetailPage from '@/pages/News/NewsDetailPage';
import EventsPage from '@/pages/Events/EventsPage';
import EventDetailPage from '@/pages/Events/EventDetailPage';
import GalleryPage from '@/pages/Gallery/GalleryPage';
import PartnershipPage from '@/pages/Partnership/PartnershipPage';
import VolunteerPage from '@/pages/Volunteer/VolunteerPage';
import TransparencyPage from '@/pages/Transparency/TransparencyPage';
import ContactPage from '@/pages/Contact/ContactPage';
import PrivacyPolicyPage from '@/pages/Privacy/PrivacyPolicyPage';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import { ROUTES } from '@/utils/constants';

function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.FOCUS_AREAS} element={<FocusAreasPage />} />
          <Route path={ROUTES.PROGRAMS} element={<ProgramsPage />} />
          <Route path={ROUTES.PROGRAM_DETAIL} element={<ProgramDetailPage />} />
          <Route path={ROUTES.FOUNDERS} element={<FoundersPage />} />
          <Route path={ROUTES.TEAM} element={<TeamPage />} />
          <Route path={ROUTES.NEWS} element={<NewsPage />} />
          <Route path={ROUTES.NEWS_DETAIL} element={<NewsDetailPage />} />
          <Route path={ROUTES.EVENTS} element={<EventsPage />} />
          <Route path={ROUTES.EVENT_DETAIL} element={<EventDetailPage />} />
          <Route path={ROUTES.GALLERY} element={<GalleryPage />} />
          <Route path={ROUTES.PARTNERSHIP} element={<PartnershipPage />} />
          <Route path={ROUTES.VOLUNTEER} element={<VolunteerPage />} />
          <Route path={ROUTES.TRANSPARENCY} element={<TransparencyPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={ROUTES.PRIVACY_POLICY} element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
