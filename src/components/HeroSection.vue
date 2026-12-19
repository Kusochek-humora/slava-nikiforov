<script setup lang="ts">
import heroGif from '../assets/hero.gif';
import { menu } from '../menu';
import MobileMenu from './MobileMenu.vue';

</script>

<template>
  <section id="top" class="hero">
    <MobileMenu />
    <div class="hero__text">
      <h1 class="hero__title">Слава<br />Никифоров</h1>
      <nav class="hero__nav" aria-label="Меню">
        <ul class="hero__menu">
          <li v-for="m in menu" :key="m.label">
            <a :href="m.href" :class="{ accent: m.accent }">{{ m.label }}</a>
          </li>
        </ul>
      </nav>
      <p class="hero__contacts hero__contacts--desk">
        Предложения: <a href="mailto:offers@slavanikiforov.com">offers@slavanikiforov.com</a><br />
        Выступления: <a href="tel:+77051970470">+7 705 197 04 70</a> (Kz)
      </p>
    </div>
    <img class="hero__img" :src="heroGif" width="1300" height="1224" alt="Слава Никифоров" fetchpriority="high" />
  </section>
</template>

<style scoped>
.hero {
  overflow: hidden;
  min-height: 100svh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(16px, 4vw, 64px);
  padding: clamp(24px, 6vw, 96px) var(--pad);
  padding-left: clamp(40px, 9vw, 170px);
}
.hero__title {
  font-size: clamp(34px, 5.2vw, 84px);
  letter-spacing: 0.04em;
  line-height: 1.02;
  color: var(--teal);
}
.hero__menu {
  list-style: none;
  margin: clamp(20px, 3vw, 40px) 0 clamp(20px, 3vw, 40px) calc(-1 * clamp(28px, 3.5vw, 56px));
  padding: 0;
  display: grid;
  gap: clamp(6px, 1vw, 14px);
}
.hero__menu li {
  display: flex;
  gap: clamp(12px, 1.6vw, 24px);
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(20px, 2.9vw, 43px);
  letter-spacing: 0.08em;
  line-height: 1.15;
}
.hero__menu li::before {
  content: '-';
  width: clamp(16px, 2vw, 32px);
  text-align: center;
  flex: none;
}
.hero__menu a {
  text-decoration: none;
  transition: color 0.15s;
}
.hero__menu a:hover {
  color: var(--teal);
}
.hero__menu .accent,
.hero__menu li:has(.accent)::before {
  color: var(--youtube);
}
.hero__contacts {
  margin: 0;
  font-size: clamp(11px, 1.1vw, 14px);
  letter-spacing: 0.14em;
  line-height: 1.7;
}
.hero__contacts a {
  text-decoration: none;
}
.hero__img {
  width: min(135%, 1100px);
  max-width: none;
  height: auto;
  justify-self: center;
  margin-left: -8%;
}

/* до 1024: одна колонка, меню уходит в бургер, hero закреплён — следующий блок наезжает «шторкой» */
@media (max-width: 1023px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    align-items: start;
    height: 100svh;
    min-height: 0;
    padding: 36px var(--pad) 24px;
    gap: 16px;
    position: sticky;
    top: 0;
    background: var(--white);
  }
  .hero__nav,
  .hero__contacts--desk {
    display: none;
  }
  .hero__title {
    font-size: clamp(26px, 8vw, 48px);
    max-width: calc(100% - 64px);
  }
  .hero__img {
    width: auto;
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    min-height: 0;
    margin-left: 0;
    object-fit: contain;
    justify-self: center;
    align-self: center;
    /* чуть крупнее вписанной картинки; лишнее по краям обрезает .hero (overflow: hidden) */
    transform: scale(1.4);
    /* под заголовком и бургером, чтобы белый фон гифки их не перекрывал */
    position: relative;
    z-index: -1;
  }
}
</style>
