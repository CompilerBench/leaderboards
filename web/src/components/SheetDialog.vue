<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { flies, fly } from '../lib/flight'
import type { Flight } from '../lib/flight'
import { calm } from '../lib/storage'
import { t } from '../lib/words'

/** A window over the page. It grows out of `from`, and goes back there. When both have parts with the same data-share, each part travels by itself. Esc, the cross and a tap beside it close it, and the browser gives the focus back. */
const props = defineProps<{ label: string; from?: () => HTMLElement | null | undefined }>()
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ close: [] }>()
const sheet = ref<HTMLDialogElement>()
const NAME = 'sheet'
let air: Flight | null = null
let leaving = false

/** The browser draws one thing turning into another when both have the same name, one before the change and one after it. */
async function turn(before: HTMLElement | null | undefined, change: () => Promise<unknown>, after: () => HTMLElement | null | undefined) {
  if (!before || calm() || !('startViewTransition' in document)) return change()
  const root = document.documentElement
  root.dataset.move = 'grow'
  before.style.viewTransitionName = NAME
  let fresh: HTMLElement | null | undefined
  const show = document.startViewTransition(async () => {
    before.style.viewTransitionName = ''
    await change()
    fresh = after()
    if (fresh) fresh.style.viewTransitionName = NAME
  })
  // Skipped when another one starts. The window is open or closed all the same.
  show.ready.catch(() => {})
  try {
    await show.finished
  } finally {
    if (fresh) fresh.style.viewTransitionName = ''
    if (root.dataset.move === 'grow') delete root.dataset.move
  }
}
/** The card, when it has parts that can travel. */
function pilot(): HTMLElement | null {
  const card = props.from?.()
  return card && sheet.value && !calm() && flies(card, sheet.value) ? card : null
}
/** Nothing of a flight stays behind, however it ended. */
function ground() {
  air?.end()
  air = null
  leaving = false
}
async function sync() {
  if (!open.value) return sheet.value?.close()
  await nextTick()
  if (!sheet.value || sheet.value.open) return
  const card = pilot()
  if (card) {
    sheet.value.showModal()
    const mine = air = fly(card, sheet.value)
    await mine.landed
    if (!leaving && air === mine) ground()
    return
  }
  await turn(props.from?.(), async () => { if (open.value && !sheet.value?.open) sheet.value?.showModal() }, () => sheet.value)
}
/** Closes it while there is still something in it to see. Browsers only ask once on Esc and then close it themselves, so the key is caught first. */
async function leave() {
  if (leaving) return
  const card = pilot()
  if (card) {
    leaving = true
    if (air) air.turn()
    else air = fly(card, sheet.value!, true)
    await air.landed
    sheet.value?.close()
    ground()
    open.value = false
    return
  }
  void turn(props.from && sheet.value, async () => {
    sheet.value?.close()
    open.value = false
    await nextTick()
    // Somebody was quick and opened the next one in the meantime.
    if (open.value) await sync()
  }, () => (open.value ? sheet.value : props.from?.()))
}
function closed() {
  // The browser says so a moment later. By then it may be open again.
  if (sheet.value?.open) return
  ground()
  open.value = false
  emit('close')
}
watch(open, sync)
onMounted(sync)
</script>

<template>
  <!-- Tapping beside it lands on the dialog itself. -->
  <dialog ref="sheet" class="popup" :class="{ grows: from }" :aria-label="label" @close="closed" @keydown.esc.prevent="leave" @cancel.prevent="leave" @click.self="leave">
    <div v-if="open">
      <header><slot name="before" /><h2><slot name="title" /></h2><slot name="tools" /><button type="button" class="shut" data-late autofocus :aria-label="t('nav.close')" @click="leave"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" /></svg></button></header>
      <slot />
    </div>
  </dialog>
</template>

<style>
:root:has(.popup[open]) {
  overflow: hidden;
}

.popup {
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

/* While it flies, the plate is its background. */
.popup.flying {
  overflow: visible;
  border-color: transparent;
  background: none;
  box-shadow: none;
}

.popup .flight-plate {
  position: absolute;
  margin: -1px;
  padding: 0;
  border: 1px solid var(--teal);
  border-radius: .8rem;
  background: linear-gradient(180deg, color-mix(in srgb, var(--glow) 16%, var(--card)), var(--card) 16rem);
  box-shadow: 0 0 3rem color-mix(in srgb, var(--glow) 55%, transparent);
}

.popup.flying > :not(.flight-plate) {
  position: relative;
}

.popup [data-share]:not(.plot *) {
  display: inline-block;
  transform-origin: 0 0;
}

.popup::backdrop {
  background: rgb(8 6 14/.8);
}

.popup > div {
  display: grid;
  padding: 1rem 1.4rem 1.2rem;
}

.popup header {
  display: flex;
  align-items: center;
  gap: .6rem;
}

.popup h2 {
  flex: 1;
  min-width: 0;
}

.popup h2 {
  margin: 0;
  font: italic 900 1.7rem/1.1 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
}

.popup h2 small {
  color: var(--muted);
  font-size: .62em;
}

.popup .shut {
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
  cursor: var(--press);
}

.popup .shut:hover {
  color: var(--teal);
}

.popup .shut svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.2;
  stroke-linecap: round;
}

@media (max-width:45rem) {
  .popup > div {
    padding: .8rem .9rem 1rem;
  }

  .popup h2 {
    font-size: 1.35rem;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .popup[open]:not(.grows) {
    animation: sheet-open .26s cubic-bezier(.2, 1.2, .4, 1);
  }

  @supports not (view-transition-name:none) {
    .popup[open]:not(.flying) {
      animation: sheet-open .26s cubic-bezier(.2, 1.2, .4, 1);
    }
  }

  .popup[open]::backdrop {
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
