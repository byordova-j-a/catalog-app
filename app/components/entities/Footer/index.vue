<template>
  <div class="footer">
    <div
      v-for="({ heading, items }, id) in FOOTER_CONFIG"
      :key="id"
      class="footer__section"
    >
      <div class="footer__section-heading">{{ heading }}</div>
      <NuxtLink
        v-for="({ title, href }, idx) in items"
        :key="idx"
        :to="href"
        class="footer__section-item"
      >
        {{ title }}
      </NuxtLink>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { FOOTER_CONFIG } from './models';
</script>

<style scoped lang="scss">
.footer {
  display: flex;
  background-color: #{$black};
}
.footer__section {
  display: flex;
  flex-direction: column;
  user-select: none;
}
.footer__section-heading {
  color: #{$dark-grey};
}
.footer__section-item {
  color: #{$white};
  text-decoration: none;
  user-select: none;
  cursor: pointer;
}

@media #{$mobile-breakpoint} {
  .footer {
    padding: get-mobile-size(60) get-mobile-size(20);
    gap: get-mobile-size(73);
    flex-direction: column;
  }
  .footer__section {
    gap: get-mobile-size(14);
  }
  .footer__section-heading,
  .footer__section-item {
    font-size: get-mobile-size(14);
    line-height: get-mobile-size(20);
  }
}

@media #{$desktop-breakpoint} {
  .footer {
    padding: get-desktop-size(60) get-desktop-size(100);
    gap: get-desktop-size(80);
  }
  .footer__section {
    gap: get-desktop-size(14);
    width: get-desktop-size(315);
  }
  .footer__section-heading,
  .footer__section-item {
    font-size: get-desktop-size(14);
    line-height: get-desktop-size(20);
  }
}
</style>
