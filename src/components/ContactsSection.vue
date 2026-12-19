<script setup lang="ts">
import tg from '../assets/social-1.png';
import ig from '../assets/social-2.png';

const contacts = [
  { label: 'Предложения', value: 'offers@slavanikiforov.com', href: 'mailto:offers@slavanikiforov.com' },
  { label: 'Выступления', value: '+7 705 197 04 70 (Kz)', href: 'tel:+77051970470' },
  { label: 'Выступления', value: '+7 705 927 80 09 (Kz)', href: 'tel:+77059278009' },
  { label: 'Коммерческие вопросы', value: '+7 708 989 95 60', href: 'tel:+77089899560' },
];
</script>

<template>
  <section id="contacts" class="contacts" aria-labelledby="contacts-title">
    <div class="contacts__main">
      <h2 id="contacts-title" class="contacts__title">связаться</h2>
      <ul class="contacts__list">
        <li v-for="c in contacts" :key="c.value">
          <small>{{ c.label }}:</small>
          <a :href="c.href">{{ c.value }}</a>
        </li>
      </ul>
    </div>
    <div class="contacts__social">
      <span>Соц. сети:</span>
      <a href="https://t.me/nikiforovstandup" target="_blank" rel="noopener" aria-label="Telegram"><img :src="tg" alt="" width="40" height="40" /></a>
      <a href="https://instagram.com/nikiforov.standup" target="_blank" rel="noopener" aria-label="Instagram"><img :src="ig" alt="" width="40" height="40" /></a>
    </div>
  </section>
</template>

<style scoped>
.contacts {
  max-width: 1000px;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 56px) var(--pad) clamp(40px, 6vw, 80px);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
}
.contacts__title {
  font-size: clamp(30px, 3.6vw, 52px);
  letter-spacing: 0.06em;
}
.contacts__list {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
  font-size: clamp(11px, 1.1vw, 14px);
  letter-spacing: 0.14em;
}
.contacts__list small {
  display: block;
  font-size: inherit;
  opacity: 0.8;
}
.contacts__list a {
  overflow-wrap: anywhere; /* длинный e-mail не распирает экран */
  text-decoration: none;
  border-bottom: 1px solid transparent;
}
.contacts__list a:hover {
  border-color: currentColor;
}
.contacts__social {
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(16px, 1.8vw, 26px);
  letter-spacing: 0.08em;
}
.contacts__social img {
  width: 40px;
  height: 40px;
  transition: transform 0.15s;
}
.contacts__social a:hover img {
  transform: scale(1.12);
}
</style>
