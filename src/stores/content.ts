import { defineStore } from 'pinia';
import { getShows, getVideos } from '../api';
import type { Show, Video } from '../types';

export const useContent = defineStore('content', {
  state: () => ({ shows: [] as Show[], videos: [] as Video[], loaded: false, failed: false }),
  actions: {
    async load() {
      try {
        [this.shows, this.videos] = await Promise.all([getShows(), getVideos()]);
      } catch {
        this.failed = true; // сайт не должен ломаться, если бекенд недоступен
      } finally {
        this.loaded = true;
      }
    },
  },
});
