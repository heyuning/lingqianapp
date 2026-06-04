<script lang="ts">
import { getStoredUser } from "./src/utils/storage";

export default {
  onLaunch() {
    console.log("App Launch");
    if (!getStoredUser()) {
      uni.reLaunch({
        url: "/pages/login/index"
      });
    }
  },
  onShow() {
    console.log("App Show");
  },
  onHide() {
    console.log("App Hide");
  }
};
</script>

<template>
  <slot />
</template>

<style lang="scss">
page {
  background: #f4efe6;
  color: #1f2937;
  font-family: "PingFang SC", "Helvetica Neue", sans-serif;
}

view,
text,
button {
  box-sizing: border-box;
}
</style>
