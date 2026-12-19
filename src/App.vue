<script setup lang="ts">
import { onMounted } from 'vue';
import { useContent } from './stores/content';
import HeroSection from './components/HeroSection.vue';
import ShowsSection from './components/ShowsSection.vue';
import VideosSection from './components/VideosSection.vue';
import ContactsSection from './components/ContactsSection.vue';
import GridOverlay from './components/GridOverlay.vue';

const content = useContent();
onMounted(() => content.load());
</script>

<template>
  <main>
    <HeroSection />
    <div class="cover">
    <ShowsSection v-if="content.shows.length" :shows="content.shows" />
    <section v-else-if="content.loaded" id="shows" class="empty">
      <h2 class="section-title">стендап тур</h2>
      <p>{{ content.failed ? 'Афиша временно недоступна' : 'Новые даты скоро появятся' }}</p>
    </section>
    <VideosSection :videos="content.videos" />
    <ContactsSection />
    </div>
  </main>
  <GridOverlay />
</template>

<style scoped>
/* всё после hero лежит поверх него — эффект «шторки» на мобильных */
.cover {
  position: relative;
  z-index: 1;
  background: var(--white);
}
.empty {
  padding: clamp(48px, 10vw, 120px) var(--pad);
  background: var(--teal);
  color: var(--white);
}
.empty p {
  margin-top: 24px;
}
</style>
