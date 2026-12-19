<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import type { Show } from '../types';
import { formatDate } from '../utils/format';

const props = defineProps<{ show: Show | null }>();
const emit = defineEmits<{ close: [] }>();

const closeBtn = ref<HTMLButtonElement>();
let opener: HTMLElement | null = null;

const onKey = (e: KeyboardEvent) => e.key === 'Escape' && emit('close');

// пока окно открыто — страница под ним не скроллится, фокус возвращается на кнопку-открывашку
watch(
  () => props.show,
  async (s) => {
    if (s) {
      opener = document.activeElement as HTMLElement | null;
      document.documentElement.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
      await nextTick();
      closeBtn.value?.focus();
    } else {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus?.();
    }
  },
);
onBeforeUnmount(() => {
  document.documentElement.style.overflow = '';
  window.removeEventListener('keydown', onKey);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="pm">
      <div v-if="show && show.poster" class="pm" role="dialog" aria-modal="true" :aria-label="`Афиша: ${show.city}`" @click.self="emit('close')">
        <button ref="closeBtn" type="button" class="pm__close" aria-label="Закрыть" @click="emit('close')">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="3" stroke-linecap="round" /></svg>
        </button>
        <figure class="pm__fig">
          <img :src="show.poster" :alt="`Афиша: ${show.city}`" />
          <figcaption>{{ show.city }} · {{ formatDate(show.date) }}, {{ show.time }}</figcaption>
        </figure>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.pm {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3vw, 40px);
  background: rgb(0 40 48 / 0.88);
  overflow: auto;
}
.pm__fig {
  margin: 0;
  display: grid;
  gap: 12px;
  justify-items: center;
  max-width: 100%;
}
.pm__fig img {
  display: block;
  max-width: 100%;
  max-height: calc(100svh - 110px);
  width: auto;
  height: auto;
  background: var(--teal);
}
.pm__fig figcaption {
  color: var(--white);
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(14px, 1.6vw, 20px);
  letter-spacing: 0.08em;
  text-align: center;
}
.pm__close {
  position: fixed;
  top: 12px;
  right: 12px;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 0;
  background: none;
  color: var(--white);
  cursor: pointer;
  z-index: 1;
}
.pm-enter-active,
.pm-leave-active {
  transition: opacity 0.2s ease;
}
.pm-enter-from,
.pm-leave-to {
  opacity: 0;
}
</style>
