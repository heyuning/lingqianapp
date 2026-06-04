<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import CustomTabBar from "@/components/CustomTabBar.vue";
import { fetchLedgerEntries } from "@/services/api";
import type { LedgerItem, LedgerResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const month = ref("2026-05");
const ledger = ref<LedgerResponse | null>(null);

const groupedEntries = computed(() => {
  const groups: Record<string, LedgerItem[]> = {};

  (ledger.value?.items || []).forEach((item) => {
    const dayKey = item.occurredAt.slice(0, 10);
    groups[dayKey] ||= [];
    groups[dayKey].push(item);
  });

  return Object.entries(groups).map(([date, items]) => ({
    date,
    items,
    total: items.reduce((sum, item) => sum + (item.type === "expense" ? item.amount : 0), 0)
  }));
});

async function loadData() {
  ledger.value = await fetchLedgerEntries(user.value?.id, month.value);
}

function formatMonth(value: string) {
  const [year, monthValue] = value.split("-");
  return `${year}年${Number(monthValue)}月`;
}

function formatDateLabel(date: string, index: number) {
  const [, monthValue, dayValue] = date.split("-");
  const week = ["日", "一", "二", "三", "四", "五", "六"][new Date(date).getDay()];
  if (index === 0) return `今日 ${monthValue}月${dayValue}日 周${week}`;
  if (index === 1) return `昨日 ${monthValue}月${dayValue}日 周${week}`;
  return `${monthValue}月${dayValue}日 周${week}`;
}

function formatAmount(value: number) {
  return value.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function categoryTone(category: string) {
  if (category.includes("日用")) return "daily";
  if (category.includes("交通")) return "transport";
  if (category.includes("住房")) return "housing";
  if (category.includes("工资")) return "salary";
  return "food";
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="toolbar">
      <view class="month-pill">
        <text>{{ formatMonth(month) }}</text>
      </view>
      <view class="segment">
        <text class="segment-item segment-item--active">明细</text>
        <text class="segment-item">日历</text>
      </view>
    </view>

    <view class="summary-card">
      <view class="summary-item">
        <text class="summary-label">本月收入</text>
        <text class="summary-value summary-value--green">¥ {{ formatAmount(ledger?.income || 0) }}</text>
      </view>
      <view class="summary-item">
        <text class="summary-label">本月支出</text>
        <text class="summary-value summary-value--orange">¥ {{ formatAmount(ledger?.expense || 0) }}</text>
      </view>
      <view class="summary-item">
        <text class="summary-label">当前结余</text>
        <text class="summary-value summary-value--blue">¥ {{ formatAmount(ledger?.balance || 0) }}</text>
      </view>
    </view>

    <view class="list-card">
      <view v-for="(group, groupIndex) in groupedEntries" :key="group.date" class="group-block">
        <view class="group-head">
          <text class="group-date">{{ formatDateLabel(group.date, groupIndex) }}</text>
          <text class="group-total">支出 ¥ {{ formatAmount(group.total) }}</text>
        </view>

        <view v-for="item in group.items" :key="item.id" class="entry-row">
          <view class="entry-icon" :class="`entry-icon--${categoryTone(item.category)}`">
            <text>{{ item.category.slice(0, 1) }}</text>
          </view>
          <view class="entry-main">
            <text class="entry-title">{{ item.note || item.category }}</text>
            <text class="entry-sub">{{ item.memberName }} {{ item.occurredAt.slice(11, 16) }}</text>
          </view>
          <view class="entry-side">
            <text class="entry-amount" :class="item.type === 'income' ? 'income' : 'expense'">
              {{ item.type === "income" ? "+" : "-" }}¥ {{ formatAmount(item.amount) }}
            </text>
            <text class="entry-category">{{ item.category }}</text>
          </view>
        </view>
      </view>
    </view>

    <CustomTabBar current="ledger" />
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
.group-head,
.entry-row,
.summary-card {
  display: flex;
  align-items: center;
}

.toolbar,
.group-head,
.entry-row {
  justify-content: space-between;
}

.month-pill,
.segment,
.summary-card,
.list-card {
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18rpx 40rpx rgba(163, 103, 25, 0.08);
}

.month-pill {
  padding: 18rpx 24rpx;
  font-size: 28rpx;
  color: #5c3f27;
}

.segment {
  display: flex;
  padding: 8rpx;
}

.segment-item {
  min-width: 100rpx;
  padding: 14rpx 0;
  text-align: center;
  border-radius: 999rpx;
  font-size: 24rpx;
  color: #7c644d;
}

.segment-item--active {
  background: linear-gradient(90deg, #ff8b1f 0%, #ffb22c 100%);
  color: #fff;
}

.summary-card {
  margin-top: 20rpx;
  padding: 24rpx 12rpx;
}

.summary-item {
  flex: 1;
  padding: 0 16rpx;
  text-align: center;
}

.summary-label {
  display: block;
  font-size: 24rpx;
  color: #8d735b;
}

.summary-value {
  display: block;
  margin-top: 16rpx;
  font-size: 34rpx;
  font-weight: 700;
}

.summary-value--green {
  color: #2eb35f;
}

.summary-value--orange {
  color: #ff7f1e;
}

.summary-value--blue {
  color: #4d7dff;
}

.list-card {
  margin-top: 20rpx;
  padding: 12rpx 24rpx 20rpx;
}

.group-block + .group-block {
  margin-top: 24rpx;
}

.group-head {
  padding: 16rpx 0 8rpx;
}

.group-date,
.group-total {
  font-size: 24rpx;
  color: #96806c;
}

.entry-row {
  gap: 18rpx;
  padding: 22rpx 0;
  border-bottom: 1px solid #f3e8dc;
}

.entry-row:last-child {
  border-bottom: none;
}

.entry-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  color: #fff;
  font-size: 28rpx;
  font-weight: 700;
  background: #ff8b1f;
}

.entry-icon--food {
  background: #ff8b1f;
}

.entry-icon--daily {
  background: #ffb81a;
}

.entry-icon--transport {
  background: #4d8df7;
}

.entry-icon--housing {
  background: #56bf70;
}

.entry-icon--salary {
  background: #4d8df7;
}

.entry-main {
  flex: 1;
}

.entry-title {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #442d1b;
}

.entry-sub,
.entry-category {
  display: block;
  margin-top: 8rpx;
  font-size: 22rpx;
  color: #a08a74;
}

.entry-side {
  text-align: right;
}

.entry-amount {
  display: block;
  font-size: 30rpx;
  font-weight: 700;
}

.expense {
  color: #2f2924;
}

.income {
  color: #4d7dff;
}
</style>
