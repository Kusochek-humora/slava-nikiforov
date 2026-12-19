<script setup lang="ts">
import { ref } from 'vue';
import type { Show } from '../types';
import { formatDate } from '../utils/format';

// Временно скрываем заметку (notion). Вернуть: true.
const SHOW_NOTES = false;

const props = defineProps<{ show: Show }>();
const emit = defineEmits<{ expand: [show: Show] }>();

// «Копировать»: город, дата и время, адрес и ссылка на билет — одним текстом
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

async function copy() {
  const s = props.show;
  const text = [s.city, `${formatDate(s.date)}, ${s.time}`, s.address, s.ticketUrl].filter(Boolean).join('\n');
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea'); // запасной вариант для http / старых браузеров
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  copied.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => (copied.value = false), 2000);
}
</script>

<template>
  <article class="card">
    <div class="card__poster">
      <img v-if="show.poster" :src="show.poster" :alt="`Афиша: ${show.city}`" loading="lazy" draggable="false" />
      <button v-if="show.poster" type="button" class="card__expand" aria-label="Открыть афишу крупно" title="Расширить" @click="emit('expand', show)">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div v-else class="card__stub"><span>{{ show.city }}</span></div>
    </div>

    <div class="card__info">
      <dl class="card__meta">
        <div class="row row--city">
          <dt class="sr">Город</dt>
          <dd>{{ show.city }}</dd>
        </div>
        <div class="row">
          <dt class="sr">Когда и где</dt>
          <dd>{{ formatDate(show.date) }} |<br />{{ show.address }}</dd>
        </div>
        <div class="row">
          <dt class="sr">Начало</dt>
          <dd>начало {{ show.time }}</dd>
        </div>
        <div v-if="SHOW_NOTES && show.note" class="row row--note">
          <dt class="sr">Заметка</dt>
          <dd>{{ show.note }}</dd>
        </div>
      </dl>

      <div class="card__actions">
        <button type="button" class="btn btn--outline card__btn" :class="{ 'is-done': copied }" @click="copy">
          {{ copied ? 'скопировано' : 'поделиться' }}
        </button>
        <a v-if="show.ticketUrl" class="btn btn--solid card__btn" :href="show.ticketUrl" target="_blank" rel="noopener">билет</a>
        <span class="sr" role="status" aria-live="polite">{{ copied ? 'Скопировано' : '' }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: grid;
  grid-template-columns: var(--poster-w, clamp(130px, 18vw, 280px)) minmax(0, 1fr);
  gap: clamp(14px, 2.4vw, 36px);
  align-items: start;
  padding: clamp(16px, 2.4vw, 32px) 0;
  border-top: 1px solid rgb(255 255 255 / 0.45);
  color: var(--white);
}
.card:first-child {
  border-top: 0;
}
.card__poster {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
}
.card__expand {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: rgb(0 0 0 / 0.55);
  color: var(--white);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.card__expand svg {
  width: 14px;
  height: 14px;
}
.card__expand:hover,
.card__expand:focus-visible {
  background: var(--white);
  color: var(--teal);
}
.card__poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card__stub {
  height: 100%;
  display: grid;
  place-items: center;
  padding: 12px;
  text-align: center;
  background: repeating-linear-gradient(135deg, transparent 0 14px, rgb(255 255 255 / 0.12) 14px 16px);
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(18px, 2.4vw, 36px);
}
.card__meta {
  margin: 0;
  font-size: clamp(11px, 1.1vw, 15px);
  letter-spacing: 0.14em;
  line-height: 1.55;
}
.row {
  padding: 0.55em 0;
}
.row:first-child {
  padding-top: 0;
}
.row + .row {
  border-top: 1px solid rgb(255 255 255 / 0.45);
}
.row dd {
  margin: 0;
}
.row--city dd {
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(22px, 2.4vw, 36px);
  letter-spacing: 0.06em;
  line-height: 1.1;
}
.row--note {
  background: var(--white);
  color: var(--teal);
  width: fit-content; /* длина по тексту */
  max-width: 100%;
  padding: 0.55em 0.8em;
  margin-top: 0.4em;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.card__actions {
  display: grid;
  width: max-content;
  max-width: 100%;
  gap: 8px;
  margin-top: clamp(10px, 1.4vw, 18px);
}
.card__btn {
  min-width: clamp(104px, 9vw, 138px);
}
.card__btn.is-done {
  background: var(--white);
  color: var(--teal);
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

/* телефон: афиша сверху на всю ширину, описание снизу */
@media (max-width: 520px) {
  .card {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
}
</style>
