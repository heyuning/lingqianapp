<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import CustomTabBar from "@/components/CustomTabBar.vue";
import { fetchSummary } from "@/services/api";
import type { SummaryResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const summary = ref<SummaryResponse | null>(null);

const chartPoints = computed(() => {
  const list = summary.value?.recentDays || [];
  const max = Math.max(...list.map((item) => item.amount), 1);

  return list.map((item, index) => ({
    ...item,
    x: index * 78 + 28,
    y: 170 - (item.amount / max) * 120
  }));
});

const polylinePoints = computed(() =>
  chartPoints.value.map((point) => `${point.x},${point.y}`).join(" ")
);

async function loadData() {
  summary.value = await fetchSummary(user.value?.id);
}

function formatAmount(value: number) {
  return value.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="toolbar">
      <view class="month-pill">
        <text>{{ summary?.month?.replace("-", "年") }}月</text>
      </view>
      <view class="year-pill">
        <text class="year-pill__active">月</text>
        <text>年</text>
      </view>
    </view>

    <view class="card">
      <view class="card-head">
        <text class="card-title">收支趋势</text>
        <view class="legend">
          <text class="legend-item">收入</text>
          <text class="legend-item legend-item--orange">支出</text>
        </view>
      </view>

      <view class="chart-area">
        <svg class="chart-svg" viewBox="0 0 540 180">
          <polyline
            v-if="polylinePoints"
            :points="polylinePoints"
            fill="none"
            stroke="#7bc36a"
            stroke-width="4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            v-for="point in chartPoints"
            :key="point.label"
            :cx="point.x"
            :cy="point.y"
            r="5"
            fill="#7bc36a"
          />
        </svg>
        <view class="axis-row">
          <text v-for="point in chartPoints" :key="point.label">{{ point.label }}</text>
        </view>
      </view>
    </view>

    <view class="card">
      <text class="card-title">收支对比</text>
      <view class="donut-wrap">
        <view class="donut">
          <text class="donut-label">总支出</text>
          <text class="donut-value">¥{{ formatAmount(summary?.expense || 0) }}</text>
        </view>
        <view class="ratio-list">
          <view v-for="item in summary?.categories || []" :key="item.name" class="ratio-row">
            <text class="ratio-name">{{ item.name }}</text>
            <text class="ratio-percent">{{ item.percent }}%</text>
            <text class="ratio-amount">¥{{ formatAmount(item.amount) }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="card">
      <text class="card-title">本月概览</text>
      <view class="overview-grid">
        <view class="overview-box">
          <text class="overview-label">收入</text>
          <text class="overview-value overview-value--green">¥{{ formatAmount(summary?.income || 0) }}</text>
          <text class="overview-change">较上月 +8.6%</text>
        </view>
        <view class="overview-box">
          <text class="overview-label">支出</text>
          <text class="overview-value overview-value--orange">¥{{ formatAmount(summary?.expense || 0) }}</text>
          <text class="overview-change">较上月 -5.3%</text>
        </view>
        <view class="overview-box">
          <text class="overview-label">结余</text>
          <text class="overview-value overview-value--blue">¥{{ formatAmount(summary?.balance || 0) }}</text>
          <text class="overview-change">较上月 +23.9%</text>
        </view>
      </view>
    </view>

    <CustomTabBar current="stats" />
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

.toolbar,
.card-head,
.donut-wrap,
.ratio-row,
.axis-row {
  display: flex;
}

.toolbar,
.card-head,
.ratio-row {
  justify-content: space-between;
  align-items: center;
}

.month-pill,
.year-pill,
.card {
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18rpx 40rpx rgba(163, 103, 25, 0.08);
}

.month-pill {
  padding: 18rpx 24rpx;
  font-size: 28rpx;
  color: #5c3f27;
}

.year-pill {
  display: flex;
  gap: 14rpx;
  padding: 8rpx;
  font-size: 24rpx;
  color: #846b54;
}

.year-pill__active {
  padding: 10rpx 26rpx;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #ff8b1f 0%, #ffb22c 100%);
  color: #fff;
}

.card {
  margin-top: 20rpx;
  padding: 28rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #402919;
}

.legend {
  display: flex;
  gap: 18rpx;
}

.legend-item {
  font-size: 22rpx;
  color: #6cb85e;
}

.legend-item--orange {
  color: #ff8b1f;
}

.chart-area {
  margin-top: 18rpx;
}

.chart-svg {
  width: 100%;
  height: 220rpx;
}

.axis-row {
  justify-content: space-between;
  margin-top: 8rpx;
  font-size: 20rpx;
  color: #9b866f;
}

.donut-wrap {
  gap: 28rpx;
  margin-top: 24rpx;
}

.donut {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 210rpx;
  height: 210rpx;
  border-radius: 50%;
  background:
    conic-gradient(#ff8b1f 0 35%, #ffc247 35% 54%, #4d8df7 54% 68%, #56bf70 68% 80%, #a565f3 80% 100%);
  text-align: center;
  position: relative;
  color: #fff;
}

.donut::after {
  content: "";
  position: absolute;
  inset: 28rpx;
  border-radius: 50%;
  background: #fffdf9;
}

.donut-label,
.donut-value {
  position: relative;
  z-index: 1;
  color: #5c412b;
}

.donut-label {
  font-size: 22rpx;
}

.donut-value {
  margin-top: 10rpx;
  font-size: 28rpx;
  font-weight: 700;
}

.ratio-list {
  flex: 1;
}

.ratio-row + .ratio-row {
  margin-top: 18rpx;
}

.ratio-name,
.ratio-percent,
.ratio-amount {
  font-size: 24rpx;
  color: #5f4430;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16rpx;
  margin-top: 20rpx;
}

.overview-box {
  padding: 20rpx;
  border-radius: 22rpx;
  background: linear-gradient(180deg, #fffaf4 0%, #fff4e8 100%);
}

.overview-label {
  display: block;
  font-size: 24rpx;
  color: #8f745a;
}

.overview-value {
  display: block;
  margin-top: 14rpx;
  font-size: 30rpx;
  font-weight: 700;
}

.overview-value--green {
  color: #2eb35f;
}

.overview-value--orange {
  color: #ff7f1e;
}

.overview-value--blue {
  color: #4d7dff;
}

.overview-change {
  display: block;
  margin-top: 10rpx;
  font-size: 20rpx;
  color: #9f876e;
}
</style>
