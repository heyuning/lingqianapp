<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import { fetchSummary } from "@/services/api";
import type { SummaryResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const summary = ref<SummaryResponse | null>(null);

const maxRecentAmount = computed(() =>
  Math.max(...(summary.value?.recentDays.map((item) => item.amount) || [1]))
);

async function loadData() {
  summary.value = await fetchSummary(user.value?.id);
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="hero">
      <text class="hero-title">统计洞察</text>
      <text class="hero-desc">{{ summary?.insight || "正在为你生成本月分析" }}</text>
    </view>

    <view class="card">
      <view class="card-head">
        <text class="card-title">近 7 日支出趋势</text>
        <text class="card-tag">{{ summary?.month }}</text>
      </view>

      <view class="chart-row">
        <view v-for="item in summary?.recentDays || []" :key="item.label" class="chart-item">
          <view class="chart-bar-wrap">
            <view
              class="chart-bar"
              :style="{ height: `${Math.max(20, (item.amount / maxRecentAmount) * 180)}rpx` }"
            ></view>
          </view>
          <text class="chart-label">{{ item.label }}</text>
        </view>
      </view>
    </view>

    <view class="card">
      <view class="card-head">
        <text class="card-title">分类支出占比</text>
        <text class="card-tag">自定义分类 {{ summary?.customCategoryCount || 0 }}</text>
      </view>

      <view v-for="item in summary?.categories || []" :key="item.name" class="category-row">
        <view class="dot"></view>
        <text class="category-name">{{ item.name }}</text>
        <text class="category-percent">{{ item.percent }}%</text>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 40rpx;
  background:
    radial-gradient(circle at top left, rgba(132, 204, 22, 0.12), transparent 25%),
    linear-gradient(180deg, #f6f0e7 0%, #f3ede3 100%);
}

.hero,
.card {
  border-radius: 28rpx;
  background: rgba(255, 250, 243, 0.95);
  box-shadow: 0 18rpx 40rpx rgba(88, 61, 22, 0.06);
}

.hero {
  padding: 30rpx;
}

.hero-title {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  color: #1f2937;
}

.hero-desc {
  display: block;
  margin-top: 14rpx;
  font-size: 27rpx;
  line-height: 1.7;
  color: #7a6c60;
}

.card {
  margin-top: 20rpx;
  padding: 28rpx;
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #111827;
}

.card-tag {
  font-size: 24rpx;
  color: #8b7360;
}

.chart-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 28rpx;
}

.chart-item {
  width: 13%;
  text-align: center;
}

.chart-bar-wrap {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 200rpx;
}

.chart-bar {
  width: 42rpx;
  border-radius: 999rpx 999rpx 10rpx 10rpx;
  background: linear-gradient(180deg, #f59e0b, #d97706);
}

.chart-label {
  display: block;
  margin-top: 14rpx;
  font-size: 22rpx;
  color: #7a6c60;
}

.category-row {
  display: flex;
  align-items: center;
  margin-top: 24rpx;
}

.dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  background: #d97706;
}

.category-name {
  margin-left: 16rpx;
  flex: 1;
  font-size: 28rpx;
  color: #374151;
}

.category-percent {
  font-size: 28rpx;
  font-weight: 700;
  color: #1f2937;
}
</style>
