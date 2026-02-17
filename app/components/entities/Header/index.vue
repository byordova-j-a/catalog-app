<template>
  <div class="header">
    <div class="header__icon"></div>
    <div class="header__navigation-bar">
      <Icon
        name="mdi-menu"
        class="header__navigation-bar__icon"
      ></Icon>
      <div class="header__navigation-bar__item-list">
        <NuxtLink
          v-for="{ id, title, href } in HEADER_CONFIG"
          :key="id"
          class="header__navigation-bar__item"
          :to="href"
        >
          {{ title }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { HEADER_CONFIG } from './models';
</script>

<style scoped lang="scss">
.header {
  display: flex;
  width: 100%;
  box-sizing: border-box;
  align-items: center;
}
.header__icon {
  background-color: #ff0000;
  aspect-ratio: 1/1;
}
.header__navigation-bar {
  background-color: #{$grey};
  box-sizing: border-box;
  font-weight: 400;
}

@media #{$mobile-breakpoint} {
  .header {
    height: get-mobile-size(60);
    padding: get-mobile-size(10) get-mobile-size(20);
    justify-content: space-between;
  }
  .header__icon {
    height: get-mobile-size(28);
  }
  .header__navigation-bar {
    height: get-mobile-size(40);
    aspect-ratio: 1/1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .header__navigation-bar__icon {
    height: get-mobile-size(24);
    width: get-mobile-size(24);
  }
  .header__navigation-bar__item-list {
    display: none;
  }
}

@media #{$desktop-breakpoint} {
  .header {
    height: get-desktop-size(82);
    padding: get-desktop-size(20) get-desktop-size(60);
    gap: get-desktop-size(327);
  }
  .header__icon {
    height: get-desktop-size(42);
  }
  .header__navigation-bar {
    height: get-desktop-size(40);
    width: get-desktop-size(590);
    display: flex;
    padding: get-desktop-size(10) get-desktop-size(24);
  }
  .header__navigation-bar__item-list {
    display: flex;
    width: 100%;
    height: 100%;
    gap: get-desktop-size(40);
  }

  .header__navigation-bar__item {
    font-size: get-desktop-size(14);
    line-height: get-desktop-size(20);
    color: #{$black};
    text-decoration: none;
    user-select: none;
    cursor: pointer;
  }
  .header__navigation-bar__icon {
    display: none;
  }
}
</style>
