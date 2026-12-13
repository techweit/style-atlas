import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue';
import catalog from 'virtual:atlas-catalog';
import { readFilters, filterUrl } from '../../shared/filters.js';
import { readSaved, toggleSaved } from '../../shared/saved.js';
import { filterCatalog } from '../../shared/search.js';

export function useCatalog() {
  const categories = new Set(catalog.map((item) => item.category));
  const current = () => readFilters(new URLSearchParams(location.search), categories);
  const filters = reactive(current());
  const saved = ref(readSaved());
  const savedCount = computed(() => catalog.filter((item) => saved.value.has(item.id)).length);
  const result = computed(() => filterCatalog(catalog, filters, saved.value));
  const saveError = ref('');

  function toggle(id) {
    try {
      saved.value = toggleSaved(id);
      saveError.value = '';
    } catch {
      saveError.value = 'このブラウザでは保存できません';
    }
  }
  function restore() {
    saved.value = readSaved();
    Object.assign(filters, current());
  }
  watch(filters, () => history.replaceState(null, '', filterUrl(location.href, filters)), {
    immediate: true,
  });
  for (const event of ['storage', 'pageshow', 'popstate']) {
    onMounted(() => window.addEventListener(event, restore));
    onUnmounted(() => window.removeEventListener(event, restore));
  }
  return { filters, saved, savedCount, saveError, toggle, result };
}
