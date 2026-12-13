<script setup>
defineProps({ name: String, size: { type: Number, default: 17 } });
</script>
<template>
  <svg
    aria-hidden="true"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linejoin="round"
    stroke-linecap="round"
  >
    <g v-if="name === 'bookmark'"><path d="M6 4h12v17l-6-4-6 4z" /></g>
    <g v-if="name === 'search'">
      <circle cx="10" cy="10" r="6.5" />
      <path d="m15 15 5 5" />
    </g>
    <g v-if="name === 'grid'">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </g>
    <g v-if="name === 'list'"><path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1" /></g>
    <g v-if="name === 'sort'"><path d="M3 6h18M3 12h13M3 18h7" /></g>
    <g v-if="name === 'chev'"><path d="m6 9 6 6 6-6" /></g>
  </svg>
</template>
