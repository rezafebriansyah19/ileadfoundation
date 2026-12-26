import { FOUNDERS_DATA } from '@/data/founders';
import { FOCUS_AREAS_DATA } from '@/data/focusAreas';
import { PROGRAMS_DATA } from '@/data/programs';
import { EVENTS_DATA } from '@/data/events';
import { NEWS_DATA } from '@/data/news';
import { GALLERY_ALBUMS, GALLERY_ITEMS } from '@/data/gallery';
import {
  IMPACT_STATS,
  TEAM_STRUCTURE,
  TRANSPARENCY_REPORTS,
} from '@/data/organization';
// Future REST API integration:
// import apiClient from './apiClient';
// import { API_ENDPOINTS } from './endpoints';

/**
 * Frontend service layer returning centralized local mock data.
 * Replace each method's body with `apiClient.get(API_ENDPOINTS.*)` when backend is ready.
 */
export const foundationService = {
  async getFounders() {
    return FOUNDERS_DATA;
  },
  async getFocusAreas() {
    return FOCUS_AREAS_DATA;
  },
  async getPrograms() {
    return PROGRAMS_DATA;
  },
  async getProgramBySlug(slug) {
    return PROGRAMS_DATA.find((item) => item.slug === slug) || null;
  },
  async getEvents() {
    return EVENTS_DATA;
  },
  async getEventBySlug(slug) {
    return EVENTS_DATA.find((item) => item.slug === slug) || null;
  },
  async getNews() {
    return NEWS_DATA;
  },
  async getNewsBySlug(slug) {
    return NEWS_DATA.find((item) => item.slug === slug) || null;
  },
  async getGallery() {
    return { albums: GALLERY_ALBUMS, items: GALLERY_ITEMS };
  },
  async getImpactStats() {
    return IMPACT_STATS;
  },
  async getTeamStructure() {
    return TEAM_STRUCTURE;
  },
  async getTransparencyReports() {
    return TRANSPARENCY_REPORTS;
  },
};
