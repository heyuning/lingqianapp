<script setup lang="ts">
import { onMounted, ref } from "vue";

import { fetchLedgerEntries } from "@/services/api";
import type { LedgerResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const month = ref("2026-05");
const ledger = ref<LedgerResponse | null>(null);

async function loadData() {
  ledger.value = await fetchLedgerEntries(user.value?.id, month.value);
}

function toMonthText(value: string) {
  const [year, monthValue] = value.split("-");
  return `${year}年${Number(monthValue)}月`;
}

function openAddEntry() {
  uni.navigateTo({
    url: "/pages/add-entry/index"
  });
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="month-card">
      <text class="month-title">{{ toMonthText(month) }}</text>
      <text class="month-subtitle">默认查看当前月的每一笔收支</text>
    </view>

    <view class="summary-strip">
      <view class="summary-item">
        <text class="summary-label">收入</text>
        <text class="summary-value">¥ {{ ledger?.income.toFixed(2) || "0.00" }}</text>
      </view>
      <view class="summary-item">
        <text class="summary-label">支出</text>
        <text class="summary-value">¥ {{ ledger?.expense.toFixed(2) || "0.00" }}</text>
      </view>
      <view class="summary-item">
        <text class="summary-label">结余</text>
        <text class="summary-value">¥ {{ ledger?.balance.toFixed(2) || "0.00" }}</text>
      </view>
    </view>

    <view class="list-card">
      <view v-for="item in ledger?.items || []" :key="item.id" class="entry-row">
        <view>
          <text class="entry-category">{{ item.category }}</text>
          <text class="entry-note">{{ item.note || item.ledgerName }}</text>
          <text class="entry-meta">{{ item.memberName }} · {{ item.occurredAt.slice(5, 10) }}</text>
        </view>
        <text class="entry-amount" :class="item.type === 'expense' ? 'expense' : 'income'">
          {{ item.type === "expense" ? "-" : "+" }}¥ {{ item.amount.toFixed(2) }}
        </text>
      </view>
    </view>

    <button class="fab" @click="openAddEntry">记一笔</button>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 120rpx;
  background: linear-gradient(180deg, #f6f0e7 0%, #f3ede3 100%);
}

.month-card,
.summary-strip,
.list-card {
  border-radius: 28rpx;
  background: rgba(255, 250, 243, 0.95);
  box-shadow: 0 18rpx 40rpx rgba(88, 61, 22, 0.06);
}

.month-card {
  padding: 30rpx;
}

.month-title {
  display: block;
  font-size: 38rpx;
  font-weight: 700;
  color: #1f2937;
}

.month-subtitle {
  display: block;
  margin-top: 12rpx;
  font-size: 26rpx;
  color: #8b7360;
}

.summary-strip {
  display: flex;
  justify-content: space-between;
  margin-top: 20rpx;
  padding: 24rpx;
}

.summary-item {
  width: 33.33%;
}

.summary-label {
  display: block;
  font-size: 24rpx;
  color: #8b7360;
}

.summary-value {
  display: block;
  margin-top: 16rpx;
  font-size: 30rpx;
  font-weight: 700;
  color: #1f2937;
}

.list-card {
  margin-top: 20rpx;
  padding: 10rpx 24rpx;
}

.entry-row {
  display: flex;
  justify-content: space-between;
  padding: 24rpx 0;
  border-bottom: 1px solid #efe3cf;
}

.entry-row:last-child {
  border-bottom: none;
}

.entry-category {
  display: block;
  font-size: 30rpx;
  font-weight: 700;
  color: #1f2937;
}

.entry-note,
.entry-meta {
  display: block;
  margin-top: 8rpx;
  font-size: 25rpx;
  color: #7a6c60;
}

.entry-amount {
  align-self: center;
  font-size: 30rpx;
  font-weight: 700;
}

.expense {
  color: #d97706;
}

.income {
  color: #10b981;
}

.fab {
  position: fixed;
  right: 30rpx;
  bottom: 150rpx;
  width: 180rpx;
  height: 84rpx;
  line-height: 84rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #fff;
  font-size: 28rpx;
  font-weight: 700;
  box-shadow: 0 18rpx 36rpx rgba(217, 119, 6, 0.28);
}
</style>
