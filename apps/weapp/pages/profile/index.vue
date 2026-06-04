<script setup lang="ts">
import { computed, ref } from "vue";

import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());

const menuItems = computed(() => [
  { title: "分类管理", path: "/pages/categories/index", mode: "navigate" },
  { title: "家庭成员", path: "", mode: "toast" },
  { title: "预算设置", path: "", mode: "toast" },
  { title: "导出数据", path: "", mode: "toast" }
]);

function handleMenu(item: { title: string; path: string; mode: string }) {
  if (item.mode === "navigate") {
    uni.navigateTo({
      url: item.path
    });
    return;
  }

  uni.showToast({
    title: `${item.title} 开发中`,
    icon: "none"
  });
}

function toLogin() {
  uni.navigateTo({
    url: "/pages/login/index"
  });
}
</script>

<template>
  <view class="page">
    <view class="profile-card">
      <view class="avatar">{{ (user?.nickname || "家").slice(0, 1) }}</view>
      <view class="profile-main">
        <text class="name">{{ user?.nickname || "未登录用户" }}</text>
        <text class="desc">当前账本：家庭账本</text>
      </view>
      <button class="mini-btn" @click="toLogin">切换登录</button>
    </view>

    <view class="menu-card">
      <view v-for="item in menuItems" :key="item.title" class="menu-row" @click="handleMenu(item)">
        <text class="menu-title">{{ item.title }}</text>
        <text class="menu-arrow">></text>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx;
  background: linear-gradient(180deg, #f6f0e7 0%, #f3ede3 100%);
}

.profile-card,
.menu-card {
  border-radius: 28rpx;
  background: rgba(255, 250, 243, 0.95);
  box-shadow: 0 18rpx 40rpx rgba(88, 61, 22, 0.06);
}

.profile-card {
  display: flex;
  align-items: center;
  padding: 28rpx;
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #fff;
  font-size: 38rpx;
  font-weight: 700;
}

.profile-main {
  flex: 1;
  margin-left: 22rpx;
}

.name {
  display: block;
  font-size: 34rpx;
  font-weight: 700;
  color: #1f2937;
}

.desc {
  display: block;
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #7a6c60;
}

.mini-btn {
  min-width: 140rpx;
  height: 70rpx;
  line-height: 70rpx;
  border: none;
  border-radius: 999rpx;
  background: #f6ead6;
  color: #9a5d07;
  font-size: 24rpx;
}

.menu-card {
  margin-top: 20rpx;
  padding: 6rpx 24rpx;
}

.menu-row {
  display: flex;
  justify-content: space-between;
  padding: 28rpx 0;
  border-bottom: 1px solid #efe3cf;
}

.menu-row:last-child {
  border-bottom: none;
}

.menu-title,
.menu-arrow {
  font-size: 28rpx;
  color: #374151;
}
</style>
