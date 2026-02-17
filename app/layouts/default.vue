<template>
  <div class="page">
    <EntityHeader />
    <div class="page__content">
      <slot></slot>
      <EntityFooter />
    </div>
  </div>
</template>

<style scoped lang="scss">
.page {
  height: 100svh;
  width: 100svw;
  display: flex;
  flex-direction: column;
}
.page__content {
  overflow-x: hidden;
  overflow-y: auto;
}

@media #{$mobile-breakpoint} {
  .catalog-page__content {
    padding: get-mobile-size(20) get-mobile-size(20) get-mobile-size(40);
  }
}
</style>
