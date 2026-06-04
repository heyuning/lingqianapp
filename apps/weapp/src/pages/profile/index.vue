<script setup lang="ts">
import { computed, ref } from "vue";

import CustomTabBar from "@/components/CustomTabBar.vue";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());

const menuItems = computed(() => [
  { title: "成员管理", desc: "管理家庭成员与权限", mode: "toast" },
  { title: "账本管理", desc: "切换账本或创建新账本", mode: "toast" },
  { title: "分类管理", desc: "管理收入与支出分类", mode: "navigate", path: "/pages/categories/index" },
  { title: "预算设置", desc: "设置月度预算与提醒", mode: "toast" },
  { title: "数据导出", desc: "导出账单数据（Excel）", mode: "toast" },
  { title: "记账提醒", desc: "每日提醒记账", mode: "toast" },
  { title: "意见反馈", desc: "告诉我们你的想法", mode: "toast" },
  { title: "关于我们", desc: "版本 1.0.0", mode: "toast" }
]);

function handleMenu(item: { title: string; desc: string; mode: string; path?: string }) {
  if (item.mode === "navigate" && item.path) {
    uni.navigateTo({ url: item.path });
    return;
  }

  uni.showToast({
    title: `${item.title} 开发中`,
    icon: "none"
  });
}
</script>

<template>
  <view class="page">
    <view class="hero-card">
      <view class="avatar-group">
        <view class="avatar">家</view>
      </view>
      <view class="hero-main">
        <text class="hero-name">{{ user?.nickname || "幸福一家人" }}</text>
        <text class="hero-desc">已陪伴你记账 128 天</text>
      </view>
    </view>

    <view class="ledger-card">
      <view>
        <text class="ledger-title">家庭账本 · 共享中</text>
        <text class="ledger-desc">3 位家庭成员</text>
      </view>
      <view class="members">
        <text class="member-dot">我</text>
        <text class="member-dot">妈</text>
        <text class="member-dot">爸</text>
      </view>
    </view>

    <view class="menu-card">
      <view v-for="item in menuItems" :key="item.title" class="menu-row" @click="handleMenu(item)">
        <view>
          <text class="menu-title">{{ item.title }}</text>
          <text class="menu-desc">{{ item.desc }}</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <CustomTabBar current="profile" />
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 180rpx;
  background:
    radial-gradient(circle at top center, rgba(255, 179, 71, 0.14), transparent 30%),
    linear-gradient(180deg, #fff9f1 0%, #fffdf9 100%);
}

.hero-card,
.ledger-card,
.menu-card {
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18rpx 40rpx rgba(163, 103, 25, 0.08);
}

.hero-card {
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
  background: linear-gradient(180deg, #ffb66a 0%, #ff8c28 100%);
  color: #fff;
  font-size: 36rpx;
  font-weight: 700;
}

.hero-main {
  margin-left: 22rpx;
}

.hero-name {
  display: block;
  font-size: 36rpx;
  font-weight: 700;
  color: #4a2e18;
}

.hero-desc {
  display: block;
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #9b7f66;
}

.ledger-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18rpx;
  padding: 24rpx 28rpx;
  background: linear-gradient(180deg, #fff8ef 0%, #fff2df 100%);
}

.ledger-title {
  display: block;
  font-size: 28rpx;
  font-weight: 700;
  color: #7e5a2e;
}

.ledger-desc {
  display: block;
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #a38666;
}

.members {
  display: flex;
  gap: 12rpx;
}

.member-dot {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: linear-gradient(180deg, #ffb66a 0%, #ff8c28 100%);
  color: #fff;
  font-size: 20rpx;
}

.menu-card {
  margin-top: 20rpx;
  padding: 0 24rpx;
}

.menu-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1px solid #f2e6da;
}

.menu-row:last-child {
  border-bottom: none;
}

.menu-title {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #4b301a;
}

.menu-desc {
  display: block;
  margin-top: 10rpx;
  font-size: 22rpx;
  color: #a18a73;
}

.menu-arrow {
  font-size: 28rpx;
  color: #c2a58a;
}
</style>
