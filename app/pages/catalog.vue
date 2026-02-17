<template>
  <div class="catalog-page">
    <p class="catalog-page__heading">каталог</p>
    <WidgetProductsCatalog :data="displayedProductList"></WidgetProductsCatalog>

    <div
      v-if="isProductsFetcherShown"
      class="catalog-page__products-fetcher"
    >
      <div
        v-if="hasFetchError"
        class="catalog-page__error-message"
      >
        Произошла ошибка, попоробуйте позже
      </div>
      <UIButton
        :text="fetchButtonText"
        :type="EButtonType.OUTLINED"
        :is-loading="isLoading"
        @click="fetchProducts"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStateStore } from '~/stores';
import { EButtonType, type TProduct } from '~/utils/types';

const store = useStateStore();

const isLoading = ref(false);

const currentPage = ref(1);
const displayedProductList = ref<TProduct[]>([]);
const isProductsFetcherShown = ref(true);

const totalPages = computed(() => store.getTotalPages);
const isLastPage = computed(() => currentPage.value === totalPages.value);

const hasFetchError = computed(() => store.getFetchErrorState);
const hasFetchCurrentListError = computed(() => store.getFetchCurrentListErrorState);
const hasFetchTotalPagesError = computed(() => store.getFetchTotalPagesErrorState);

const fetchButtonText = computed(() => (store.getFetchErrorState ? 'Повторить' : 'Показать ещё'));

const fetchProducts = async () => {
  if (hasFetchTotalPagesError.value) {
    await store.fetchTotalPages();
  }

  if ((isLastPage.value || isLoading.value) && !hasFetchCurrentListError.value) return;

  isLoading.value = true;

  if (!hasFetchCurrentListError.value) {
    currentPage.value++;
  }
  await store.fetchCurrentProductList(currentPage.value);

  isLoading.value = false;
  isProductsFetcherShown.value = !(currentPage.value >= totalPages.value && !hasFetchError.value);
};

await callOnce(
  async () => {
    await store.fetchCurrentProductList(currentPage.value);
  },
  { mode: 'navigation' }
);

await callOnce(async () => {
  await store.fetchTotalPages();
});

watch(
  () => store.getCurrentProductList,
  (currentList) => {
    displayedProductList.value = displayedProductList.value.concat(currentList);
  },
  { immediate: true }
);
</script>

<style scoped lang="scss">
.catalog-page {
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.catalog-page__heading {
  text-transform: uppercase;
  font-weight: 500;
  user-select: none;
}
.catalog-page__products-fetcher {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.catalog-page__error-message {
  display: flex;
  align-items: center;
}

@media #{$mobile-breakpoint} {
  .catalog-page {
    padding: get-mobile-size(20) get-mobile-size(0) get-mobile-size(40);
    gap: get-mobile-size(40);
  }
  .catalog-page__heading {
    font-size: get-mobile-size(24);
    line-height: get-mobile-size(29);
  }
  .catalog-page__products-fetcher {
    gap: get-mobile-size(20);
  }
  .catalog-page__error-message {
    font-size: get-mobile-size(14);
    line-height: get-mobile-size(20);
    height: get-mobile-size(40);
  }
}

@media #{$desktop-breakpoint} {
  .catalog-page {
    padding: get-desktop-size(100) get-desktop-size(0);
    gap: get-desktop-size(110);
  }
  .catalog-page__heading {
    font-size: get-desktop-size(42);
    line-height: get-desktop-size(46);
  }
  .catalog-page__products-fetcher {
    gap: get-desktop-size(20);
  }
  .catalog-page__error-message {
    font-size: get-desktop-size(14);
    line-height: get-desktop-size(20);
    height: get-desktop-size(40);
  }
}
</style>
