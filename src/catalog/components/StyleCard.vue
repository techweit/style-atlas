<script setup>
import Icon from './Icon.vue';
defineProps({ item: { type: Object, required: true }, saved: Boolean });
defineEmits(['save']);
</script>

<template>
  <article class="card">
    <a class="card-link" :href="item.url">
      <div class="plate" aria-hidden="true">
        <img :src="item.thumbnail" loading="lazy" decoding="async" alt="" />
      </div>
      <div class="cardbody">
        <div class="card-meta">
          <span class="num">No. {{ item.number }}</span
          ><i></i>{{ item.category }}
        </div>
        <h3>{{ item.name }}</h3>
        <div class="jp">{{ item.nameJa }}</div>
        <p>{{ item.description }}</p>
        <div class="card-example"><span>DEMO</span> {{ item.example }}</div>
      </div>
    </a>
    <button
      class="bookmark"
      :data-save="item.id"
      :aria-label="item.name + (saved ? 'の保存を解除' : 'を保存')"
      :aria-pressed="saved"
      @click="$emit('save', item.id)"
    >
      <Icon name="bookmark" />
    </button>
  </article>
</template>
