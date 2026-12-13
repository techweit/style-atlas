<script setup>
import Icon from './Icon.vue';
defineProps({ active: Boolean, savedCount: Number });
</script>
<template>
  <header class="bar">
    <div class="bar-inner">
      <a class="brand" href="./" aria-label="Style Atlas ホーム"
        ><i class="mark" aria-hidden="true"></i>Style Atlas</a
      >
      <nav aria-label="メイン">
        <label class="theme-control"
          ><select data-theme-select aria-label="表示テーマ">
            <option value="system">システム</option>
            <option value="light">ライト</option>
            <option value="dark">ダーク</option></select
          ><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg></label
        ><a href="./?view=saved" id="navSaved" :class="{ active }"
          ><Icon name="bookmark" />保存済み <span id="saveCount">{{ savedCount }}</span></a
        >
      </nav>
    </div>
  </header>
</template>
