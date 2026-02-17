<template>
  <div class="main-page">
    <div class="main-page__content">
      <div class="main-page__heading">Тестовое задание</div>
      <NuxtLink
        class="main-page__button"
        to="/catalog"
        ><UIButton
          :type="EButtonType.FLAT"
          text="В каталог"
      /></NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { EButtonType } from '~/utils/types';
</script>

<style scoped lang="scss">
.main-page {
  position: relative;
}
.main-page__content {
  display: flex;
  flex-direction: column;
  position: absolute;
  bottom: 50%;
}
.main-page__button {
  width: fit-content;
  text-decoration: none;
}
.main-page__heading {
  text-transform: uppercase;
  font-weight: 500;
  user-select: none;
}

@media #{$mobile-breakpoint} {
  .main-page {
    height: calc(100svh - get-mobile-size(60));
    padding: get-mobile-size(20);
  }
  .main-page__content {
    gap: get-mobile-size(40);
  }
  .main-page__heading {
    width: min-content;
    font-size: get-mobile-size(26);
    height: get-mobile-size(58);
  }
}

@media #{$desktop-breakpoint} {
  .main-page {
    height: calc(100svh - get-desktop-size(82));
    padding: get-desktop-size(60);
  }
  .main-page__content {
    gap: get-desktop-size(40);
  }
  .main-page__heading {
    font-size: get-desktop-size(64);
    height: get-desktop-size(70);
  }
}
</style>
