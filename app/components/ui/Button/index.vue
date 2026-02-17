<template>
  <div
    class="button"
    :class="buttonClass"
  >
    {{ buttonText }}
  </div>
</template>

<script setup lang="ts">
import type { TComponentProps } from './models';
const componentProps = withDefaults(defineProps<TComponentProps>(), { isLoading: false });

const buttonClass = computed(() => {
  if (componentProps.isLoading) return 'button_loading';

  return `button_${componentProps.type}`;
});

const buttonText = computed(() => {
  if (componentProps.isLoading) return 'Загрузка...';

  return componentProps.text;
});
</script>

<style scoped lang="scss">
.button {
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 400;
  box-sizing: border-box;
  user-select: none;
  cursor: pointer;
}
.button_flat {
  background-color: #ff0000;
  color: #{$white};
}
.button_outlined {
  border-style: solid;
  border-color: #{$black};
}

@media #{$mobile-breakpoint} {
  .button {
    font-size: get-mobile-size(14);
    line-height: get-mobile-size(20);
  }
  .button_flat {
    padding: get-mobile-size(10) get-mobile-size(29);
  }
  .button_outlined {
    padding: get-mobile-size(9) get-mobile-size(23);
    border-width: get-mobile-size(1);
  }
  .button_loading {
    padding: get-mobile-size(10) get-mobile-size(24);
  }
}

@media #{$desktop-breakpoint} {
  .button {
    font-size: get-desktop-size(14);
    line-height: get-desktop-size(20);
  }
  .button_flat {
    padding: get-desktop-size(10) get-desktop-size(29);
  }
  .button_outlined {
    padding: get-desktop-size(9) get-desktop-size(23);
    border-width: get-desktop-size(1);
  }
  .button_loading {
    padding: get-desktop-size(10) get-desktop-size(24);
  }
}
</style>
