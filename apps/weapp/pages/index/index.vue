<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import { fetchSummary } from "@/services/api";
import type { SummaryResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const summary = ref<SummaryResponse | null>(null);

const quickLinks = [
  { title: "记一笔", path: "/pages/add-entry/index" },
  { title: "账本明细", path: "/pages/ledger/index" },
  { title: "分类管理", path: "/pages/categories/index" },
  { title: "家庭成员", path: "/pages/profile/index" }
];

const statCards = computed(() => {
  if (!summary.value) {
    return [];
  }

  return [
    { label: "本月收入", value: summary.value.income, tone: "olive" },
    { label: "本月支出", value: summary.value.expense, tone: "amber" },
    { label: "当前结余", value: summary.value.balance, tone: "ink" }
  ];
});

async function loadData() {
  summary.value = await fetchSummary(user.value?.id);
}

function goTo(path: string) {
  if (path.includes("/pages/add-entry/") || path.includes("/pages/categories/")) {
    uni.navigateTo({ url: path });
    return;
  }

  if (path.includes("/pages/profile/")) {
    uni.switchTab({ url: path });
    return;
  }

  if (path.includes("/pages/ledger/")) {
    uni.switchTab({ url: path });
    return;
  }

  uni.navigateTo({ url: path });
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="hero">
      <view>
        <text class="eyebrow">Family Ledger</text>
        <text class="title">{{ user ? `${user.nickname}，欢迎回来` : "家庭共享记账助手" }}</text>
        <text class="subtitle">{{ summary?.insight || "正在为你整理本月收支概览" }}</text>
      </view>
      <button class="hero-btn" @click="goTo('/pages/add-entry/index')">记一笔</button>
    </view>

    <view class="stats-grid">
      <view
        v-for="item in statCards"
        :key="item.label"
        class="stat-card"
        :class="`stat-card--${item.tone}`"
      >
        <text class="stat-label">{{ item.label }}</text>
        <text class="stat-value">¥ {{ item.value.toFixed(2) }}</text>
      </view>
    </view>

    <view class="section-card">
      <view class="section-head">
        <text class="section-title">快捷入口</text>
        <text class="section-tag">{{ summary?.month || "当前月" }}</text>
      </view>
      <view class="quick-grid">
        <view v-for="item in quickLinks" :key="item.title" class="quick-item" @click="goTo(item.path)">
          <text class="quick-title">{{ item.title }}</text>
        </view>
      </view>
    </view>

    <view class="section-card">
      <view class="section-head">
        <text class="section-title">支出分类概览</text>
        <text class="section-tag">Top 5</text>
      </view>
      <view v-for="item in summary?.categories || []" :key="item.name" class="bar-row">
        <view class="bar-meta">
          <text>{{ item.name }}</text>
          <text>¥ {{ item.amount.toFixed(0) }}</text>
        </view>
        <view class="bar-track">
          <view class="bar-fill" :style="{ width: `${item.percent}%` }"></view>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 40rpx;
  background:
    radial-gradient(circle at top right, rgba(217, 119, 6, 0.15), transparent 32%),
    linear-gradient(180deg, #f6f0e7 0%, #f3ede3 100%);
}

.hero,
.section-card,
.stat-card {
  box-shadow: 0 18rpx 40rpx rgba(88, 61, 22, 0.07);
}

.hero {
  display: flex;
  justify-content: space-between;
  gap: 20rpx;
  padding: 32rpx;
  border-radius: 32rpx;
  background: #fffaf3;
}

.eyebrow,
.subtitle,
.stat-label,
.section-tag {
  color: #8b7360;
}

.eyebrow {
  display: block;
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.title {
  display: block;
  margin-top: 12rpx;
  font-size: 44rpx;
  line-height: 1.4;
  font-weight: 700;
  color: #1f2937;
}

.subtitle {
  display: block;
  margin-top: 16rpx;
  font-size: 27rpx;
  line-height: 1.7;
}

.hero-btn {
  align-self: flex-end;
  min-width: 160rpx;
  height: 78rpx;
  line-height: 78rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #fff;
  font-size: 28rpx;
  font-weight: 700;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20rpx;
  margin-top: 22rpx;
}

.stat-card {
  padding: 28rpx;
  border-radius: 28rpx;
}

.stat-card--olive {
  background: #dfe8cf;
}

.stat-card--amber {
  background: #fde7c3;
}

.stat-card--ink {
  grid-column: span 2;
  background: #1f2937;
}

.stat-card--ink .stat-label,
.stat-card--ink .stat-value {
  color: #f9fafb;
}

.stat-label {
  display: block;
  font-size: 26rpx;
}

.stat-value {
  display: block;
  margin-top: 28rpx;
  font-size: 40rpx;
  font-weight: 700;
}

.section-card {
  margin-top: 22rpx;
  padding: 28rpx;
  border-radius: 28rpx;
  background: rgba(255, 250, 243, 0.94);
}

.section-head,
.bar-meta {
  display: flex;
  justify-content: space-between;
}

.section-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #111827;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18rpx;
  margin-top: 20rpx;
}

.quick-item {
  padding: 24rpx;
  border-radius: 22rpx;
  background: #f7efe3;
}

.quick-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #374151;
}

.bar-row {
  margin-top: 24rpx;
}

.bar-meta {
  font-size: 26rpx;
  color: #374151;
}

.bar-track {
  overflow: hidden;
  height: 16rpx;
  margin-top: 12rpx;
  border-radius: 999rpx;
  background: #efe3cf;
}

.bar-fill {
  height: 100%;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #d97706, #fbbf24);
}
</style>
