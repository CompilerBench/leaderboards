<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { t } from '../lib/words'

/** A window over the page. Esc, the cross and a tap beside it close it, and the browser gives the focus back. */
defineProps<{ label: string }>()
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ close: [] }>()
const sheet = ref<HTMLDialogElement>()

async function sync() {
  if (!open.value) return sheet.value?.close()
  await nextTick()
  if (!sheet.value?.open) sheet.value?.showModal()
}
function closed() {
  open.value = false
  emit('close')
}
watch(open, sync)
onMounted(sync)
</script>

<template>
  <!-- Tapping beside it lands on the dialog itself. -->
  <dialog ref="sheet" class="sheet" :aria-label="label" @close="closed" @click.self="open = false">
    <div v-if="open">
      <header><h2><slot name="title" /></h2><button type="button" class="shut" :aria-label="t('nav.close')" @click="open = false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" /></svg></button></header>
      <slot />
    </div>
  </dialog>
</template>

<style>
:root:has(.sheet[open]) {
  overflow: hidden;
}

.sheet {
  width: min(100vw - 1.4rem, 76rem);
  max-width: none;
  max-height: calc(100dvh - 1.4rem);
  padding: 0;
  border: 1px solid var(--teal);
  border-radius: .8rem;
  background: linear-gradient(180deg, color-mix(in srgb, var(--glow) 16%, var(--card)), var(--card) 16rem);
  box-shadow: 0 0 3rem color-mix(in srgb, var(--glow) 55%, transparent);
  color: var(--ink);
  overflow: hidden auto;
}

.sheet::backdrop {
  background: rgb(8 6 14/.8);
}

.sheet > div {
  display: grid;
  padding: 1rem 1.4rem 1.2rem;
}

.sheet header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sheet h2 {
  margin: 0;
  font: italic 900 1.7rem/1.1 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
}

.sheet h2 small {
  color: var(--muted);
  font-size: .62em;
}

.sheet .shut {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  min-height: 0;
  margin: -.3rem -.6rem 0 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ink);
  cursor: pointer;
}

.sheet .shut:hover {
  color: var(--teal);
}

.sheet .shut svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.2;
  stroke-linecap: round;
}

@media (max-width:45rem) {
  .sheet > div {
    padding: .8rem .9rem 1rem;
  }

  .sheet h2 {
    font-size: 1.35rem;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .sheet[open] {
    animation: sheet-open .26s cubic-bezier(.2, 1.2, .4, 1);
  }

  .sheet[open]::backdrop {
    animation: sheet-shade .2s ease-out;
  }

  @keyframes sheet-open {
    from { transform: scale(.9); opacity: 0; }
  }

  @keyframes sheet-shade {
    from { opacity: 0; }
  }
}
</style>
