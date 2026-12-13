<script setup>
import { ref } from 'vue';
import CatalogHeader from './components/CatalogHeader.vue';
import FilterBar from './components/FilterBar.vue';
import StyleCard from './components/StyleCard.vue';
import { useCatalog } from './composables/useCatalog.js';

const { filters, saved, savedCount, toggle, saveError, result } = useCatalog();
const bar = ref(null);
</script>

<template>
  <a class="skip" href="#main">本文へ</a>
  <CatalogHeader :saved-count="savedCount" :active="filters.savedOnly" />
  <main id="main">
    <section v-if="!filters.savedOnly" class="hero">
      <div class="hero-copy">
        <div class="eyebrow">UI DESIGN COLLECTION</div>
        <h1>Design Atlas<em>.</em></h1>
        <p>
          UIデザインのスタイルと手法を集めた、体験できる図鑑。<br />見比べて、触れて、デザインの引き出しを広げよう。
        </p>
      </div>
      <div class="hero-art">
        <img src="/orbit.svg" alt="" /><span class="figlabel">WIREFRAME / TORUS KNOT</span>
      </div>
    </section>
    <section class="collection">
      <div class="section-top">
        <h2>
          {{ filters.savedOnly ? '保存済み' : 'スタイルコレクション' }}
          <span id="total" class="count">{{ String(result.total).padStart(2, '0') }}</span>
        </h2>
      </div>
      <FilterBar
        ref="bar"
        v-model:q="filters.q"
        v-model:category="filters.category"
        v-model:sort="filters.sort"
        v-model:layout="filters.layout"
        :counts="result.counts"
        :matches="result.items.length"
      />
      <p v-if="saveError" role="alert">{{ saveError }}</p>
      <div id="cards" class="cards" :class="filters.layout">
        <StyleCard
          v-for="item in result.items"
          :key="item.id"
          :item="item"
          :saved="saved.has(item.id)"
          @save="toggle"
        />
        <div v-if="!result.items.length" class="empty">
          <template v-if="filters.savedOnly && !savedCount">
            <p>保存したスタイルがここに並びます。</p>
            <a class="neutral" href="./">コレクションを見る</a>
          </template>
          <template v-else>
            <p>条件に合うスタイルがありません。</p>
            <button id="reset" @click="bar.reset()">検索条件をクリア</button>
          </template>
        </div>
      </div>
    </section>
  </main>
  <footer>
    <a class="brand" href="./"><i class="mark"></i>Style Atlas</a><span>UIデザイン図鑑</span>
  </footer>
</template>
