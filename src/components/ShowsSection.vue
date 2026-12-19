<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import ShowCard from './ShowCard.vue';
import PosterModal from './PosterModal.vue';
import guyImg from '../assets/guy.png';
import type { Show } from '../types';

const props = defineProps<{ shows: Show[] }>();

// Временно показываем только концерты с афишей. Вернуть все: false.
const ONLY_WITH_POSTER = true;
const visibleShows = computed(() => (ONLY_WITH_POSTER ? props.shows.filter((s) => s.poster) : props.shows));

const list = ref<HTMLElement>();
const active = ref<Show | null>(null); // афиша в модальном окне
const reveal = ref(false); // без JS/IO карточки остаются видимыми
let io: IntersectionObserver | undefined;

function observe() {
  if (!list.value || !io) return;
  list.value.querySelectorAll('.card:not(.is-in)').forEach((el) => io!.observe(el));
}

onMounted(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  reveal.value = true;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io!.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
  );
  nextTick(observe);
});
onBeforeUnmount(() => io?.disconnect());
watch(() => props.shows, () => nextTick(observe));
</script>

<template>
  <section id="shows" class="shows" :class="{ 'is-reveal': reveal }" aria-labelledby="shows-title">
    <!-- Фото закреплено слева; никакого своего скролла — колесо над ним листает страницу -->
    <aside class="shows__aside" aria-hidden="true">
      <img :src="guyImg" width="1680" height="1819" alt="" draggable="false" />
    </aside>

    <div class="shows__main">
      <h2 id="shows-title" class="section-title shows__title">стендап тур</h2>

      <div ref="list" class="shows__list">
        <ShowCard v-for="s in visibleShows" :key="s.id" :show="s" @expand="active = $event" />
      </div>

      <div class="shows__sub">
        <p>Узнайте о концерте в вашем городе первыми</p>
        <a class="btn btn--solid" href="https://t.me/nikiforovstandup" target="_blank" rel="noopener">подписаться</a>
      </div>
    </div>
    <PosterModal :show="active" @close="active = null" />
  </section>
</template>

<style scoped>
.shows {
  background: var(--teal);
  color: var(--white);
  display: grid;
  grid-template-columns: 42% minmax(0, 1fr);
  overflow-x: clip;
}
/* фото: sticky на высоту экрана, прижато к низу, обрезано по левому краю */
.shows__aside {
  position: sticky;
  top: 0;
  height: 100svh;
  align-self: start;
  overflow: hidden;
  pointer-events: none; /* события колеса/касаний идут странице */
}
.shows__aside img {
  position: absolute;
  left: -14%;
  bottom: 0;
  width: min(125%, 100svh * 0.92);
  height: auto;
  max-width: none;
  user-select: none;
}
.shows__main {
  padding: clamp(32px, 6vw, 80px) var(--pad) clamp(32px, 5vw, 64px) 0;
}
.shows__title {
  font-size: clamp(26px, 3.4vw, 52px);
}
.shows__list {
  margin-top: clamp(20px, 3vw, 48px);
}
.shows__sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: clamp(24px, 4vw, 56px);
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(14px, 1.6vw, 24px);
  letter-spacing: 0.06em;
  line-height: 1.15;
}
.shows__sub p {
  margin: 0;
  max-width: 14em;
}

/* появление при скролле: только сдвиг и прозрачность, без наклонов */
.is-reveal :deep(.card) {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.is-reveal :deep(.card.is-in) {
  opacity: 1;
  transform: none;
}

/* < 1024: фото убираем, афиши на всю ширину */
@media (max-width: 1023px) {
  .shows {
    grid-template-columns: minmax(0, 1fr);
  }
  .shows__aside {
    display: none;
  }
  .shows__main {
    padding-left: var(--pad);
  }
}
</style>
