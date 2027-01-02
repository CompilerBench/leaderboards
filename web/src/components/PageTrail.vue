<script setup lang="ts">
/** Where you are, above the headline: the way back up, one step at a time. */
defineProps<{ steps: { name: string; href?: string }[] }>()
</script>

<template>
  <nav class="trail">
    <template v-for="(s, i) in steps" :key="s.name"><span v-if="i" aria-hidden="true">/</span><a v-if="s.href" :href="s.href">{{ s.name }}</a><span v-else>{{ s.name }}</span></template>
  </nav>
</template>

<style>
.trail {
  display: flex;
  flex-wrap: wrap;
  gap: .1rem .5rem;
  margin: .2rem 0 .35rem;
  color: var(--muted);
  font: 600 .92rem/1.4 var(--body);
}

.trail a {
  color: var(--teal);
  text-decoration: none;
}

@media (hover:hover) {
  .trail a:hover {
    text-decoration: underline;
  }
}
</style>
