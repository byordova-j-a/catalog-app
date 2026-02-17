<template>
  <div class="product-card">
    <NuxtImg
      :src="componentProps.image"
      alt="товар"
      class="product-card__image"
      draggable="false"
    />
    <div class="product-card__info info-card">
      <div class="info-card__price">
        <p class="info-card__price-total">
          {{ componentProps.fullPrice }}
        </p>
        <div class="info-card__price-half">
          {{ componentProps.halfPrice }}
          × 2
        </div>
      </div>
      <div class="info-card__name">{{ componentProps.name }}</div>
    </div>
    <Icon
      name="mdi-heart-outline"
      class="product-card__icon"
    ></Icon>
  </div>
</template>

<script lang="ts" setup>
import type { TComponentProps } from './models';
const componentProps = defineProps<TComponentProps>();
</script>

<style scoped lang="scss">
.product-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  cursor: default;
}
.product-card__image {
  width: 100%;
  object-fit: cover;
}
.product-card__info {
  width: 100;
}
.info-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.info-card__price {
  display: flex;
  font-weight: 500;
}

.info-card__price-half {
  background-color: #{$black};
  width: min-content;
  color: #{$white};
  box-sizing: border-box;
  white-space: nowrap;
}
.info-card__name {
  font-weight: 400;
}
.product-card__icon {
  position: absolute;
  right: 0;
  cursor: pointer;
}

@media #{$mobile-breakpoint} {
  .product-card {
    width: get-mobile-size(150);
    height: get-mobile-size(189.1);
  }
  .product-card__image {
    height: get-mobile-size(93.1);
  }
  .product-card__info {
    height: get-mobile-size(81);
  }
  .info-card__price {
    height: get-mobile-size(44);
    flex-direction: column;
    justify-content: space-between;
  }
  .info-card__price-total {
    font-size: get-mobile-size(24);
    line-height: get-mobile-size(17);
  }
  .info-card__price-half {
    padding: get-mobile-size(4);
    height: get-mobile-size(18);
    font-size: get-mobile-size(14);
    line-height: get-mobile-size(10);
  }
  .info-card__name {
    font-size: get-mobile-size(12);
    line-height: get-mobile-size(17);
    height: get-mobile-size(34);
  }
  .product-card__icon {
    width: get-mobile-size(20);
    height: get-mobile-size(20);
  }
}

@media #{$desktop-breakpoint} {
  .product-card {
    width: get-desktop-size(290);
    height: get-desktop-size(256);
  }
  .product-card__image {
    height: get-desktop-size(180);
  }
  .product-card__info {
    height: get-desktop-size(45);
  }
  .info-card__price {
    height: get-desktop-size(18);
    flex-direction: row;
    gap: get-desktop-size(10);
  }

  .info-card__price-total {
    font-size: get-desktop-size(24);
    line-height: get-desktop-size(17);
  }
  .info-card__price-half {
    padding: get-desktop-size(4);
    height: get-desktop-size(18);
    font-size: get-desktop-size(14);
    line-height: get-desktop-size(10);
  }
  .info-card__name {
    font-size: get-desktop-size(16);
    line-height: get-desktop-size(22);
    height: get-desktop-size(22);
  }
  .product-card__icon {
    width: get-desktop-size(24);
    height: get-desktop-size(24);
  }
}
</style>
