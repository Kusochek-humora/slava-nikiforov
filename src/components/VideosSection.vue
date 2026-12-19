<script setup lang="ts">
import type { Video } from '../types';

defineProps<{ videos: Video[] }>();
</script>

<template>
  <section v-if="videos.length" id="videos" class="videos" aria-labelledby="videos-title">
    <h2 id="videos-title" class="section-title">ютуб</h2>
    <div class="videos__wrap">
      <ul class="videos__grid">
        <li v-for="v in videos" :key="v.id" class="tile">
          <iframe
            :src="v.embedUrl"
            :title="v.title || 'Видео'"
            loading="lazy"
            allowfullscreen
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            referrerpolicy="strict-origin-when-cross-origin"
          />
        </li>
      </ul>
    </div>
    <div class="videos__more">
      <a class="btn btn--teal videos__channel" href="https://www.youtube.com/@slavanikiforov01" target="_blank" rel="noopener">ютуб-канал</a>
    </div>
  </section>
</template>

<style scoped>
.videos {
  padding: clamp(40px, 6vw, 80px) var(--pad) clamp(32px, 5vw, 64px);
}
.videos__wrap {
  max-width: 1000px;
  margin: clamp(20px, 3vw, 40px) auto 0;
}
.videos__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
}
.tile {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #111;
}
.tile iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
/* кнопка под сеткой, не поверх видео */
.videos__more {
  display: flex;
  justify-content: center;
  margin-top: clamp(20px, 3vw, 40px);
}
@media (max-width: 599px) {
  .videos__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
