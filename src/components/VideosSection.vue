<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { Video } from '../types';

defineProps<{ videos: Video[] }>();

// Размеры роликов фиксированные, по ширине окна. Идут атрибутами width/height у iframe.
// При смене размера iframe пересоздаётся (key), чтобы плеер YouTube загрузился сразу нужного размера.
const SIZES = [
  { min: 769, w: 560, h: 315 }, // десктоп
  { min: 520, w: 480, h: 270 }, // планшет (768 и меньше)
  { min: 440, w: 400, h: 225 }, // ~500
  { min: 360, w: 328, h: 185 }, // основные телефоны (360–430)
  { min: 0, w: 272, h: 153 }, // 320
];
const pick = () => SIZES.find((s) => window.innerWidth >= s.min)!;

const size = ref(pick());
let timer: ReturnType<typeof setTimeout> | undefined;

function onResize() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const next = pick();
    if (next.w !== size.value.w) size.value = next;
  }, 200);
}

onMounted(() => window.addEventListener('resize', onResize));
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  clearTimeout(timer);
});
</script>

<template>
  <section v-if="videos.length" id="videos" class="videos" aria-labelledby="videos-title">
    <h2 id="videos-title" class="section-title">ютуб</h2>
    <div class="videos__wrap">
      <div class="videos__grid">
        <iframe
          v-for="v in videos"
          :key="`${v.id}-${size.w}`"
          class="videos__item"
          :width="size.w"
          :height="size.h"
          :src="v.embedUrl"
          :title="v.title || 'Видео'"
          loading="lazy"
          allowfullscreen
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
        />
      </div>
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
/* ролики по центру флексом, размеры у них фиксированные */
.videos__grid {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.videos__item {
  display: block;
  flex: none;
  border: 0;
}
/* кнопка под сеткой, не поверх видео */
.videos__more {
  display: flex;
  justify-content: center;
  margin-top: clamp(20px, 3vw, 40px);
}
</style>
