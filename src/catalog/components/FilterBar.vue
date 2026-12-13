<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Icon from './Icon.vue';

defineProps({ counts: Array, matches: Number });
const q = defineModel('q', { type: String });
const category = defineModel('category', { type: String });
const sort = defineModel('sort', { type: String });
const layout = defineModel('layout', { type: String });
const input = ref(null);

function shortcut(e) {
  if (
    e.key === '/' &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    document.activeElement !== input.value
  ) {
    e.preventDefault();
    input.value.focus();
  }
}
onMounted(() => document.addEventListener('keydown', shortcut));
onUnmounted(() => document.removeEventListener('keydown', shortcut));
defineExpose({
  reset() {
    q.value = '';
    category.value = '';
    input.value.focus();
  },
});
</script>

<template>
  <div class="toolrow">
    <label class="searchbox">
      <Icon name="search" :size="19" />
      <input
        id="query"
        ref="input"
        v-model="q"
        type="search"
        placeholder="スタイル名・キーワードで検索…"
        aria-label="スタイル名・キーワードで検索"
      />
      <kbd aria-hidden="true">/</kbd>
    </label>
  </div>
  <div id="chips" class="chips" role="group" aria-label="カテゴリ">
    <button
      v-for="[name, count] in counts"
      :key="name"
      class="chip"
      :data-category="name || 'すべて'"
      :aria-pressed="category === name"
      @click="category = name"
    >
      {{ name || 'すべて' }} <small>{{ count }}</small>
    </button>
  </div>
  <div class="results">
    <span id="matches" class="modecount" aria-live="polite">{{ matches }} 件のスタイル</span>
    <div class="tools">
      <label class="sortbox">
        <Icon name="sort" :size="15" />
        <select id="sort" v-model="sort" aria-label="並べ替え">
          <option value="default">収録順</option>
          <option value="name">名前順 A–Z</option>
        </select>
        <Icon name="chev" :size="13" />
      </label>
      <div class="viewbuttons" role="group" aria-label="表示形式">
        <button
          id="grid"
          aria-label="グリッド表示"
          :aria-pressed="layout === 'grid'"
          @click="layout = 'grid'"
        >
          <Icon name="grid" :size="15" />
        </button>
        <button
          id="list"
          aria-label="リスト表示"
          :aria-pressed="layout === 'list'"
          @click="layout = 'list'"
        >
          <Icon name="list" :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
