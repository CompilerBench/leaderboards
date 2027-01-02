<script setup lang="ts">
import { t } from '../lib/words'

defineProps<{ on: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

<template>
  <button type="button" class="sound" data-key="M" aria-keyshortcuts="M" :aria-pressed="on" @click="$emit('toggle')">
    <i aria-hidden="true"><b /><b /><b /><b /></i><span>{{ t('sound') }}</span><small aria-hidden="true">{{ t(on ? 'sound.on' : 'sound.off') }}</small>
  </button>
</template>

<style>
.bar .sound {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
}

.sound i {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  width: 1.1rem;
  height: 1rem;
}

.sound b {
  flex: 1;
  height: 100%;
  border-radius: 1px;
  background: currentcolor;
  transform: scaleY(.18);
  transform-origin: bottom;
  opacity: .6;
}

/* Both words take the same room, so the bar never jumps. */
.sound small {
  min-width: 1.65rem;
  text-align: left;
  font-size: .8rem;
  color: var(--muted);
}

.sound[aria-pressed=true] {
  --plate: color-mix(in srgb, var(--glow) 42%, var(--border))!important;
}

.sound[aria-pressed=true] small {
  color: inherit;
}

.sound[aria-pressed=true] b {
  opacity: 1;
  transform: scaleY(.85);
}

.sound[aria-pressed=true] b:nth-child(2) {
  transform: scaleY(.5);
}

.sound[aria-pressed=true] b:nth-child(4) {
  transform: scaleY(.35);
}

/* Without room for words, only the bars. Silent ones stand still, grey and struck out. */
@media (max-width:60rem) {
  .sound :is(span, small) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  .sound i {
    position: relative;
    width: 1.2rem;
  }

  .sound[aria-pressed=false] {
    --tall: .8;
  }

  .sound[aria-pressed=false] b {
    opacity: .5;
    transform: scaleY(var(--tall));
  }

  .sound[aria-pressed=false] b:nth-child(2n) {
    --tall: .45;
  }

  .sound[aria-pressed=false] i::after {
    content: "";
    position: absolute;
    left: -.15rem;
    right: -.15rem;
    top: calc(50% - .1rem);
    height: .2rem;
    border-radius: .1rem;
    background: var(--hot);
    box-shadow: 0 0 0 2px var(--bg);
    transform: rotate(-42deg);
  }

  .bar .sound[aria-pressed=true] {
    color: var(--teal);
  }

  .bar .sound[aria-pressed=true]::before {
    border-color: var(--teal);
    background: color-mix(in srgb, var(--glow) 40%, var(--bg));
    box-shadow: 0 0 .9rem color-mix(in srgb, var(--glow) 70%, transparent);
  }
}

@media (prefers-reduced-motion:no-preference) {
  .sound[aria-pressed=true] b {
    animation: level .9s ease-in-out infinite alternate;
  }

  .sound[aria-pressed=true] b:nth-child(2) {
    animation-duration: .62s;
  }

  .sound[aria-pressed=true] b:nth-child(3) {
    animation-duration: 1.13s;
  }

  .sound[aria-pressed=true] b:nth-child(4) {
    animation-duration: .74s;
  }
}

@keyframes level {
  from { transform: scaleY(.2); }
  to { transform: scaleY(1); }
}
</style>
