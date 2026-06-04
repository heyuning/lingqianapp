<script setup lang="ts">
import { computed } from "vue";

import type { IconFamily } from "@/utils/icons";

const props = withDefaults(
  defineProps<{
    glyph: string;
    family: IconFamily;
    size?: string;
    color?: string;
    weight?: string | number;
  }>(),
  {
    size: "32rpx",
    color: "currentColor",
    weight: "normal"
  }
);

const fontFamily = computed(() => (props.family === "system" ? "LingqianSystemIcons" : "LingqianCategoryIcons"));
</script>

<template>
  <text
    class="app-icon"
    :style="{
      fontFamily,
      fontSize: size,
      color,
      fontWeight: weight
    }"
  >
    {{ glyph }}
  </text>
</template>

<style scoped lang="scss">
@font-face {
  font-family: "LingqianSystemIcons";
  src:
    url("@/static/icons/font_system/iconfont.woff2") format("woff2"),
    url("@/static/icons/font_system/iconfont.woff") format("woff"),
    url("@/static/icons/font_system/iconfont.ttf") format("truetype");
}

@font-face {
  font-family: "LingqianCategoryIcons";
  src:
    url("@/static/icons/font_classification/iconfont.woff2") format("woff2"),
    url("@/static/icons/font_classification/iconfont.woff") format("woff"),
    url("@/static/icons/font_classification/iconfont.ttf") format("truetype");
}

.app-icon {
  display: inline-block;
  line-height: 1;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
