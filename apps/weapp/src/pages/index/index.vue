<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import CustomTabBar from "@/components/CustomTabBar.vue";
import { fetchLedgerEntries, fetchSummary } from "@/services/api";
import type { LedgerResponse, SummaryResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const summary = ref<SummaryResponse | null>(null);
const ledger = ref<LedgerResponse | null>(null);

const cardConfigs = [
  {
    key: "income",
    title: "本月收入",
    valueKey: "income",
    icon: "💼",
    iconClass: "summary-icon--income",
    valueClass: "summary-value--orange",
    changeText: "+8.6%",
    changeClass: "summary-change--up"
  },
  {
    key: "expense",
    title: "本月支出",
    valueKey: "expense",
    icon: "👜",
    iconClass: "summary-icon--expense",
    valueClass: "summary-value--green",
    changeText: "-5.3%",
    changeClass: "summary-change--down"
  },
  {
    key: "balance",
    title: "当前结余",
    valueKey: "balance",
    icon: "🐷",
    iconClass: "summary-icon--balance",
    valueClass: "summary-value--blue",
    changeText: "+23.9%",
    changeClass: "summary-change--up"
  }
] as const;

const categoryColors = ["#ff7d2e", "#f7b22f", "#5b8dff", "#57be78", "#a864ef"];

const categoryMeta: Record<string, { icon: string; badgeClass: string; tagClass: string }> = {
  "餐饮": { icon: "🍴", badgeClass: "entry-badge--food", tagClass: "entry-tag--food" },
  "日用": { icon: "🛍", badgeClass: "entry-badge--daily", tagClass: "entry-tag--daily" },
  "交通": { icon: "🚘", badgeClass: "entry-badge--traffic", tagClass: "entry-tag--traffic" },
  "住房": { icon: "🏠", badgeClass: "entry-badge--home", tagClass: "entry-tag--home" },
  "教育": { icon: "🎓", badgeClass: "entry-badge--education", tagClass: "entry-tag--education" }
};

const summaryCards = computed(() =>
  cardConfigs.map((card) => ({
    ...card,
    value: summary.value?.[card.valueKey] || 0
  }))
);

const recentEntries = computed(() =>
  (ledger.value?.items || [])
    .filter((item) => item.type === "expense")
    .slice(0, 3)
    .map((item, index) => ({
      ...item,
      dayLabel: formatRelativeDay(item.occurredAt, index),
      timeLabel: item.occurredAt.slice(11, 16),
      amountText: `-${formatAmount(item.amount, false)}`,
      meta: categoryMeta[item.category] || {
        icon: "💳",
        badgeClass: "entry-badge--food",
        tagClass: "entry-tag--food"
      }
    }))
);

const categoryRows = computed(() =>
  (summary.value?.categories || []).slice(0, 5).map((item, index) => ({
    ...item,
    color: categoryColors[index] || categoryColors[categoryColors.length - 1]
  }))
);

const monthText = computed(() => formatMonth(summary.value?.month || ""));

async function loadData() {
  const [summaryData, ledgerData] = await Promise.all([
    fetchSummary(user.value?.id),
    fetchLedgerEntries(user.value?.id)
  ]);

  summary.value = summaryData;
  ledger.value = ledgerData;
}

function formatMonth(value: string) {
  if (!value) {
    return "2024年5月";
  }

  const [year, month] = value.split("-");
  return `${year}年${Number(month)}月`;
}

function formatAmount(value: number, withSymbol = true) {
  const amount = value.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return withSymbol ? `¥ ${amount}` : `¥${amount}`;
}

function formatRelativeDay(occurredAt: string, index: number) {
  const date = new Date(occurredAt);
  const today = new Date();
  const currentDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const targetDay = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const diff = Math.round((currentDay - targetDay) / 86400000);

  if (diff === 0) {
    return "今天";
  }

  if (diff === 1) {
    return "昨天";
  }

  if (index === 0) {
    return "今天";
  }

  if (index === 1) {
    return "今天";
  }

  return "昨天";
}

function goLedger() {
  uni.reLaunch({ url: "/pages/ledger/index" });
}

function goStats() {
  uni.reLaunch({ url: "/pages/stats/index" });
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="header">
      <view class="brand-wrap">
        <text class="brand-title">家庭记账</text>
        <text class="brand-home">⌂</text>
      </view>
    </view>

    <view class="hero-card">
      <view class="hero-content">
        <text class="hero-title">晚上好，幸福一家人 👋</text>
        <text class="hero-subtitle">愿每一次记录，都是生活的积累</text>
      </view>
      <view class="hero-scene">
        <view class="scene-plant">
          <view class="scene-plant__leaf scene-plant__leaf--left"></view>
          <view class="scene-plant__leaf scene-plant__leaf--right"></view>
          <view class="scene-plant__pot"></view>
        </view>
        <view class="scene-frame scene-frame--small"></view>
        <view class="scene-frame scene-frame--large"></view>
        <view class="scene-lamp"></view>
        <view class="scene-table"></view>
        <view class="scene-sofa">
          <view class="scene-sofa__back"></view>
          <view class="scene-sofa__seat"></view>
          <view class="scene-sofa__arm scene-sofa__arm--left"></view>
          <view class="scene-sofa__arm scene-sofa__arm--right"></view>
        </view>
      </view>
    </view>

    <view class="month-bar">
      <view class="month-info">
        <text class="month-text">{{ monthText }}</text>
        <text class="month-arrow">⌄</text>
      </view>
      <view class="calendar-button">
        <text class="calendar-icon">☷</text>
      </view>
    </view>

    <view class="summary-grid">
      <view v-for="card in summaryCards" :key="card.key" class="summary-card">
        <view class="summary-head">
          <text class="summary-label">{{ card.title }}</text>
          <text class="summary-eye">◉</text>
        </view>
        <text class="summary-value" :class="card.valueClass">{{ formatAmount(card.value) }}</text>
        <view class="summary-foot">
          <text class="summary-foot__label">较上月</text>
          <text class="summary-change" :class="card.changeClass">{{ card.changeText }}</text>
        </view>
        <view class="summary-icon" :class="card.iconClass">{{ card.icon }}</view>
      </view>
    </view>

    <view class="section-card">
      <view class="section-head">
        <text class="section-title">最近账单</text>
        <text class="section-link" @click="goLedger">全部账单 〉</text>
      </view>

      <view class="entry-list">
        <view v-for="item in recentEntries" :key="item.id" class="entry-row">
          <view class="entry-main">
            <view class="entry-badge" :class="item.meta.badgeClass">
              <text class="entry-badge__icon">{{ item.meta.icon }}</text>
            </view>
            <view class="entry-time">
              <text class="entry-day">{{ item.dayLabel }}</text>
              <text class="entry-clock">{{ item.timeLabel }}</text>
            </view>
            <view class="entry-detail">
              <text class="entry-note">{{ item.note }}</text>
              <view class="entry-tag">
                <text class="entry-tag__dot" :class="item.meta.tagClass"></text>
                <text class="entry-tag__text">{{ item.category }}</text>
              </view>
            </view>
          </view>
          <text class="entry-amount">{{ item.amountText }}</text>
        </view>
      </view>

      <view class="section-more" @click="goLedger">
        <text>查看更多账单</text>
        <text class="section-more__arrow">⌄</text>
      </view>
    </view>

    <view class="section-card">
      <view class="section-head">
        <text class="section-title">支出分类占比</text>
        <text class="section-link" @click="goStats">本月 ⌄</text>
      </view>

      <view class="category-list">
        <view v-for="item in categoryRows" :key="item.name" class="category-row">
          <view class="category-left">
            <text class="category-name">{{ item.name }}</text>
            <view class="category-bar">
              <view class="category-bar__fill" :style="{ width: `${item.percent}%`, background: item.color }"></view>
            </view>
          </view>
          <view class="category-right">
            <text class="category-amount">{{ formatAmount(item.amount, false) }}</text>
            <text class="category-percent">{{ item.percent }}%</text>
          </view>
        </view>
      </view>
    </view>

    <CustomTabBar current="home" />
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 18rpx 10rpx 198rpx;
  background:
    radial-gradient(circle at 50% 0%, rgba(255, 189, 96, 0.18), transparent 38%),
    linear-gradient(180deg, #fffaf3 0%, #fffdf9 42%, #fffaf5 100%);
}

.status-bar,
.header,
.brand-wrap,
.header-actions,
.month-bar,
.month-info,
.summary-head,
.summary-foot,
.section-head,
.entry-row,
.entry-main,
.entry-tag,
.section-more,
.category-row,
.category-right {
  display: flex;
  align-items: center;
}

.status-bar,
.header,
.month-bar,
.summary-head,
.summary-foot,
.section-head,
.entry-row,
.section-more,
.category-row {
  justify-content: space-between;
}

.status-bar {
  padding: 8rpx 18rpx 6rpx;
}

.status-time {
  font-size: 24rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.status-icons {
  display: flex;
  align-items: center;
  gap: 10rpx;
  color: #1f1f1f;
  font-size: 18rpx;
}

.status-signal {
  display: flex;
  align-items: flex-end;
  gap: 2rpx;
  line-height: 1;
}

.status-battery {
  width: 38rpx;
  height: 20rpx;
  padding: 2rpx;
  border: 2rpx solid #1f1f1f;
  border-radius: 6rpx;
}

.status-battery__level {
  width: 24rpx;
  height: 100%;
  border-radius: 4rpx;
  background: #1f1f1f;
}

.header {
  margin-top: 10rpx;
  padding: 0 12rpx;
}

.brand-wrap {
  gap: 6rpx;
}

.brand-title {
  font-size: 52rpx;
  font-weight: 900;
  color: #4a2d1f;
  line-height: 1;
}

.brand-home {
  color: #ff8f1f;
  font-size: 40rpx;
  line-height: 1;
}

.header-actions {
  gap: 12rpx;
}

.action-pill,
.action-circle {
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 10rpx 24rpx rgba(228, 191, 134, 0.16);
}

.action-pill {
  padding: 8rpx 18rpx;
  border: 2rpx solid rgba(240, 225, 202, 0.7);
  border-radius: 999rpx;
}

.action-dots {
  font-size: 22rpx;
  color: #2d2d2d;
  letter-spacing: 2rpx;
}

.action-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54rpx;
  height: 54rpx;
  border: 2rpx solid rgba(240, 225, 202, 0.7);
  border-radius: 50%;
}

.action-circle__inner {
  width: 16rpx;
  height: 16rpx;
  border: 4rpx solid #2f2f2f;
  border-radius: 50%;
}

.hero-card,
.summary-card,
.section-card {
  border-radius: 30rpx;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 18rpx 44rpx rgba(217, 167, 91, 0.12);
  backdrop-filter: blur(10rpx);
}

.hero-card {
  display: flex;
  justify-content: space-between;
  margin-top: 18rpx;
  padding: 30rpx 22rpx 20rpx 28rpx;
  overflow: hidden;
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 249, 240, 0.92) 72%, rgba(255, 233, 203, 0.96) 100%);
}

.hero-content {
  padding-top: 8rpx;
}

.hero-title {
  display: block;
  font-size: 26rpx;
  font-weight: 800;
  color: #4a2d1f;
}

.hero-subtitle {
  display: block;
  margin-top: 14rpx;
  font-size: 18rpx;
  color: #9d856f;
}

.hero-scene {
  position: relative;
  width: 238rpx;
  height: 118rpx;
  margin-left: 16rpx;
}

.scene-plant {
  position: absolute;
  left: 8rpx;
  bottom: 18rpx;
  width: 46rpx;
  height: 82rpx;
}

.scene-plant__leaf {
  position: absolute;
  top: 0;
  width: 16rpx;
  height: 34rpx;
  border-radius: 16rpx 16rpx 8rpx 8rpx;
  background: linear-gradient(180deg, #bed578 0%, #94bc58 100%);
}

.scene-plant__leaf--left {
  left: 8rpx;
  transform: rotate(-24deg);
}

.scene-plant__leaf--right {
  right: 8rpx;
  transform: rotate(24deg);
}

.scene-plant__pot {
  position: absolute;
  left: 9rpx;
  bottom: 0;
  width: 28rpx;
  height: 20rpx;
  border-radius: 0 0 12rpx 12rpx;
  background: linear-gradient(180deg, #f8be73 0%, #ef9b44 100%);
}

.scene-frame {
  position: absolute;
  top: 12rpx;
  border: 3rpx solid rgba(252, 212, 165, 0.9);
  background: rgba(255, 249, 240, 0.78);
}

.scene-frame--small {
  left: 78rpx;
  width: 26rpx;
  height: 24rpx;
}

.scene-frame--large {
  left: 118rpx;
  width: 34rpx;
  height: 44rpx;
}

.scene-lamp {
  position: absolute;
  right: 2rpx;
  bottom: 24rpx;
  width: 20rpx;
  height: 46rpx;
  border-radius: 10rpx 10rpx 6rpx 6rpx;
  background: linear-gradient(180deg, #ffe3b7 0%, #ffcb8e 100%);
}

.scene-table {
  position: absolute;
  left: 48rpx;
  bottom: 10rpx;
  width: 46rpx;
  height: 10rpx;
  border-radius: 999rpx;
  background: #f2a959;
}

.scene-sofa {
  position: absolute;
  right: 22rpx;
  bottom: 10rpx;
  width: 132rpx;
  height: 62rpx;
}

.scene-sofa__back {
  position: absolute;
  left: 20rpx;
  top: 0;
  width: 90rpx;
  height: 34rpx;
  border-radius: 18rpx 18rpx 0 0;
  background: linear-gradient(180deg, #ffba63 0%, #ff9d44 100%);
}

.scene-sofa__seat {
  position: absolute;
  left: 12rpx;
  bottom: 0;
  width: 108rpx;
  height: 34rpx;
  border-radius: 18rpx;
  background: linear-gradient(180deg, #ffaf58 0%, #ff9135 100%);
}

.scene-sofa__arm {
  position: absolute;
  bottom: 8rpx;
  width: 18rpx;
  height: 26rpx;
  border-radius: 10rpx;
  background: #ffbb69;
}

.scene-sofa__arm--left {
  left: 0;
}

.scene-sofa__arm--right {
  right: 0;
}

.month-bar {
  margin-top: 18rpx;
  padding: 0 14rpx 0 16rpx;
}

.month-info {
  gap: 8rpx;
}

.month-text {
  font-size: 21rpx;
  font-weight: 700;
  color: #534033;
}

.month-arrow {
  font-size: 16rpx;
  color: #8d7660;
}

.calendar-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42rpx;
  height: 42rpx;
  border-radius: 14rpx;
  background: rgba(255, 255, 255, 0.82);
  border: 2rpx solid rgba(239, 224, 198, 0.7);
}

.calendar-icon {
  font-size: 18rpx;
  color: #6e5847;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14rpx;
  margin-top: 16rpx;
}

.summary-card {
  position: relative;
  min-height: 194rpx;
  padding: 22rpx 18rpx;
}

.summary-label {
  font-size: 17rpx;
  color: #5e4d40;
}

.summary-eye {
  font-size: 16rpx;
  color: #a79079;
}

.summary-value {
  display: block;
  margin-top: 20rpx;
  font-size: 20rpx;
  font-weight: 800;
}

.summary-value--orange {
  color: #ff6f21;
}

.summary-value--green {
  color: #49b86d;
}

.summary-value--blue {
  color: #4f7dff;
}

.summary-foot {
  margin-top: 10rpx;
  justify-content: flex-start;
  gap: 8rpx;
}

.summary-foot__label,
.summary-change {
  font-size: 15rpx;
}

.summary-foot__label {
  color: #9a8573;
}

.summary-change--up {
  color: #ff6b3a;
}

.summary-change--down {
  color: #4bb66f;
}

.summary-icon {
  position: absolute;
  right: 16rpx;
  bottom: 10rpx;
  font-size: 54rpx;
  line-height: 1;
}

.summary-icon--income {
  filter: saturate(1.2);
}

.summary-icon--expense {
  filter: hue-rotate(-18deg);
}

.summary-icon--balance {
  filter: hue-rotate(20deg);
}

.section-card {
  margin-top: 18rpx;
  padding: 18rpx 16rpx 16rpx;
}

.section-title {
  font-size: 21rpx;
  font-weight: 800;
  color: #463021;
}

.section-link {
  font-size: 16rpx;
  color: #9d8672;
}

.entry-list {
  margin-top: 12rpx;
}

.entry-row {
  padding: 14rpx 0;
}

.entry-main {
  flex: 1;
  min-width: 0;
}

.entry-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42rpx;
  height: 42rpx;
  border-radius: 50%;
}

.entry-badge--food {
  background: #ff8e39;
}

.entry-badge--daily {
  background: #66c579;
}

.entry-badge--traffic {
  background: #5b8dff;
}

.entry-badge--home {
  background: #59bc7c;
}

.entry-badge--education {
  background: #a864ef;
}

.entry-badge__icon {
  font-size: 18rpx;
}

.entry-time {
  width: 62rpx;
  margin-left: 12rpx;
}

.entry-day,
.entry-clock,
.entry-tag__text,
.category-percent {
  color: #98806d;
}

.entry-day {
  display: block;
  font-size: 15rpx;
}

.entry-clock {
  display: block;
  margin-top: 4rpx;
  font-size: 14rpx;
}

.entry-detail {
  flex: 1;
  min-width: 0;
  margin-left: 14rpx;
}

.entry-note {
  display: block;
  font-size: 18rpx;
  color: #403021;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.entry-tag {
  gap: 8rpx;
  margin-top: 6rpx;
}

.entry-tag__dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
}

.entry-tag--food {
  background: #ff8e39;
}

.entry-tag--daily {
  background: #66c579;
}

.entry-tag--traffic {
  background: #5b8dff;
}

.entry-tag--home {
  background: #59bc7c;
}

.entry-tag--education {
  background: #a864ef;
}

.entry-tag__text {
  font-size: 14rpx;
}

.entry-amount {
  margin-left: 12rpx;
  font-size: 18rpx;
  color: #343434;
}

.section-more {
  justify-content: center;
  gap: 8rpx;
  padding-top: 8rpx;
  font-size: 16rpx;
  color: #9f8874;
}

.section-more__arrow {
  font-size: 14rpx;
}

.category-list {
  margin-top: 10rpx;
}

.category-row {
  gap: 16rpx;
  padding: 12rpx 0;
}

.category-left {
  flex: 1;
  min-width: 0;
}

.category-name {
  display: block;
  margin-bottom: 10rpx;
  font-size: 17rpx;
  color: #4d3a2b;
}

.category-bar {
  overflow: hidden;
  height: 8rpx;
  border-radius: 999rpx;
  background: #f3efe8;
}

.category-bar__fill {
  height: 100%;
  border-radius: 999rpx;
}

.category-right {
  justify-content: flex-end;
  gap: 14rpx;
  min-width: 156rpx;
}

.category-amount {
  font-size: 17rpx;
  color: #5a4635;
}

.category-percent {
  width: 52rpx;
  text-align: right;
  font-size: 15rpx;
}
</style>
