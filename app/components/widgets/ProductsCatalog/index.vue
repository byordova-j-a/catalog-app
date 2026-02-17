<template>
  <div class="products-catalog">
    <EntityProductCard
      v-for="{ id, ...productPros } in componentProps.data"
      :key="id"
      v-bind="productPros"
    ></EntityProductCard>
  </div>
</template>

<script setup lang="ts">
import type { TComponentProps } from './models';
const componentProps = defineProps<TComponentProps>();
</script>

<style scoped lang="scss">
.products-catalog {
  display: grid;
}

@media #{$mobile-breakpoint} {
  .products-catalog {
    grid-template-columns: repeat(2, 1fr);
    width: get-mobile-size(320);
    gap: get-mobile-size(20);
  }
}

@media #{$desktop-breakpoint} {
  .products-catalog {
    grid-template-columns: repeat(4, 1fr);
    width: get-desktop-size(1320);
    gap: get-desktop-size(40);
  }
}
</style>
