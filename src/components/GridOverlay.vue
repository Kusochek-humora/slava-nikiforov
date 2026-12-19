<script setup lang="ts">
// Dev-подсказка: клавиша G (или ?grid в адресе) показывает 12-колоночную сетку и отступы страницы.
import { onBeforeUnmount, onMounted, ref } from 'vue';

const on = ref(new URLSearchParams(location.search).has('grid'));
const onKey = (e: KeyboardEvent) => {
  if ((e.key === 'g' || e.key === 'п') && !(e.target as HTMLElement).closest('input,textarea')) on.value = !on.value;
};
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <div v-if="on" class="grid" aria-hidden="true">
    <i v-for="n in 12" :key="n" />
  </div>
</template>

<style scoped>
.grid {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
  padding: 0 var(--pad);
}
.grid i {
  background: rgb(255 0 80 / 0.12);
  border-inline: 1px solid rgb(255 0 80 / 0.35);
}
</style>
