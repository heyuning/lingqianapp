<script setup lang="ts">
import AppIcon from "@/components/AppIcon.vue";
import { tabItems } from "@/utils/icons";

defineProps<{
  current: "home" | "ledger" | "stats" | "profile";
}>();

function go(path: string, key: string) {
  if (key === "add") {
    uni.navigateTo({ url: path });
    return;
  }

  const currentRoute = getCurrentPages().slice(-1)[0]?.route;
  const targetRoute = path.replace(/^\//, "");
  if (currentRoute === targetRoute) {
    return;
  }

  uni.reLaunch({ url: path });
}
</script>

<template>
  <view class="tabbar-shell">
    <view class="tabbar">
      <view
        v-for="item in tabItems"
        :key="item.key"
        class="tab-item"
        :class="{
          'tab-item--active': item.key === current,
          'tab-item--add': item.key === 'add'
        }"
        @click="go(item.path, item.key)"
      >
        <view v-if="item.key === 'add'" class="add-bubble">
          <AppIcon :glyph="item.icon" :family="item.family" size="48rpx" color="#ffffff" />
        </view>
        <template v-else>
          <AppIcon
            class="tab-icon"
            :glyph="item.icon"
            :family="item.family"
            size="40rpx"
            :color="item.key === current ? '#ff8a1f' : '#8f7a68'"
          />
          <text class="tab-label">{{ item.label }}</text>
        </template>
        <text v-if="item.key === 'add'" class="tab-label tab-label--add">{{ item.label }}</text>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.tabbar-shell {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 30;
  padding: 0 8rpx 8rpx;
  background: linear-gradient(180deg, rgba(255, 250, 243, 0) 0%, rgba(255, 250, 243, 0.82) 32%, #fff7ef 100%);
}

.tabbar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 14rpx 26rpx 12rpx;
  border-radius: 34rpx 34rpx 0 0;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 -10rpx 34rpx rgba(223, 182, 117, 0.12);
}

.tab-item {
  flex: 1;
  text-align: center;
}

.tab-item--add {
  margin-top: -42rpx;
}

.tab-icon {
  display: block;
  width: 40rpx;
  margin: 0 auto;
}

.tab-label {
  display: block;
  margin-top: 8rpx;
  font-size: 15rpx;
  color: #897667;
}

.tab-item--active .tab-label {
  color: #ff8a1f;
  font-weight: 700;
}

.add-bubble {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 108rpx;
  height: 108rpx;
  margin: 0 auto;
  border-radius: 50%;
  background: linear-gradient(180deg, #ffb13b 0%, #ff8d19 100%);
  box-shadow:
    0 0 0 6rpx rgba(255, 250, 243, 1),
    0 18rpx 34rpx rgba(255, 154, 44, 0.3);
}

.tab-label--add {
  margin-top: 10rpx;
  color: #7f6a5b;
  font-weight: 700;
}
</style>
