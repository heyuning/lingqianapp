<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import AppIcon from "@/components/AppIcon.vue";
import { createLedgerEntry, fetchCategories } from "@/services/api";
import type { CategoryItem } from "@/types";
import { getCategoryIcon } from "@/utils/icons";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const type = ref<"income" | "expense">("expense");
const amount = ref("");
const note = ref("");
const memberName = ref("我");
const occurredAt = ref("2026年5月10日 今天");
const categories = ref<CategoryItem[]>([]);
const selectedCategory = ref("");

const showCategories = computed(() => categories.value.slice(0, 8));

async function loadCategories() {
  const response = await fetchCategories(user.value?.id, type.value);
  categories.value = [...response.system, ...response.custom];

  if (!selectedCategory.value && categories.value[0]) {
    selectedCategory.value = categories.value[0].name;
  }
}

function pickCategory(item: CategoryItem) {
  selectedCategory.value = item.name;
}

async function handleSave() {
  if (!amount.value || !selectedCategory.value) {
    uni.showToast({
      title: "请填写金额并选择分类",
      icon: "none"
    });
    return;
  }

  await createLedgerEntry({
    userId: user.value?.id,
    type: type.value,
    amount: Number(amount.value),
    category: selectedCategory.value,
    note: note.value,
    occurredAt: "2026-05-10T12:00:00.000Z",
    memberName: memberName.value,
    ledgerName: "家庭账本"
  });

  uni.showToast({
    title: "保存成功",
    icon: "success"
  });

  setTimeout(() => {
    uni.reLaunch({ url: "/pages/ledger/index" });
  }, 500);
}

function openCategoryManager() {
  uni.navigateTo({
    url: "/pages/categories/index"
  });
}

onMounted(() => {
  loadCategories();
});
</script>

<template>
  <view class="page">
    <view class="switcher">
      <text class="switch-item" :class="{ active: type === 'expense' }" @click="type = 'expense'; loadCategories()">
        支出
      </text>
      <text class="switch-item" :class="{ active: type === 'income' }" @click="type = 'income'; loadCategories()">
        收入
      </text>
    </view>

    <view class="amount-card">
      <text class="field-label">金额</text>
      <view class="amount-row">
        <text class="amount-prefix">¥</text>
        <input v-model="amount" class="amount-input" type="digit" placeholder="0.00" />
      </view>
    </view>

    <view class="form-card">
      <view class="form-row">
        <text class="row-label">日期</text>
        <text class="row-value">{{ occurredAt }}</text>
      </view>
      <view class="form-row">
        <text class="row-label">账本</text>
        <text class="row-value">家庭账本（默认）</text>
      </view>
      <view class="form-row">
        <text class="row-label">成员</text>
        <input v-model="memberName" class="row-input" placeholder="我" />
      </view>
      <view class="form-row form-row--textarea">
        <text class="row-label">备注</text>
        <textarea v-model="note" class="note-input" maxlength="50" placeholder="可输入备注信息..." />
      </view>
    </view>

    <view class="category-card">
      <view class="card-head">
        <text class="card-title">分类</text>
        <text class="card-link" @click="openCategoryManager">选择分类 ></text>
      </view>
      <view class="category-grid">
        <view
          v-for="item in showCategories"
          :key="`${item.type}-${item.name}`"
          class="category-item"
          :class="{ selected: selectedCategory === item.name }"
          @click="pickCategory(item)"
        >
          <view class="category-icon" :style="{ backgroundColor: item.color }">
            <AppIcon :glyph="getCategoryIcon(item.icon)" family="classification" size="32rpx" color="#ffffff" />
          </view>
          <text class="category-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <button class="save-btn" @click="handleSave">保存</button>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 40rpx;
  background:
    radial-gradient(circle at top center, rgba(255, 179, 71, 0.14), transparent 30%),
    linear-gradient(180deg, #fff9f1 0%, #fffdf9 100%);
}

.switcher,
.amount-card,
.form-card,
.category-card {
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18rpx 40rpx rgba(163, 103, 25, 0.08);
}

.switcher {
  display: flex;
  padding: 10rpx;
}

.switch-item {
  flex: 1;
  padding: 18rpx 0;
  border-radius: 999rpx;
  text-align: center;
  font-size: 28rpx;
  color: #7b634d;
}

.switch-item.active {
  background: linear-gradient(90deg, #ff8b1f 0%, #ffb22c 100%);
  color: #fff;
  font-weight: 700;
}

.amount-card {
  margin-top: 18rpx;
  padding: 28rpx;
}

.field-label,
.row-label {
  font-size: 26rpx;
  color: #8f745a;
}

.amount-row {
  display: flex;
  align-items: center;
  margin-top: 18rpx;
}

.amount-prefix {
  font-size: 54rpx;
  color: #ff7f1e;
}

.amount-input {
  flex: 1;
  height: 84rpx;
  margin-left: 12rpx;
  font-size: 72rpx;
  color: #ff7f1e;
}

.form-card {
  margin-top: 18rpx;
  padding: 0 24rpx;
}

.form-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 96rpx;
  border-bottom: 1px solid #f2e6da;
}

.form-row:last-child {
  border-bottom: none;
}

.form-row--textarea {
  align-items: flex-start;
  padding: 24rpx 0;
}

.row-value,
.row-input {
  font-size: 26rpx;
  color: #4b301a;
  text-align: right;
}

.row-input {
  width: 220rpx;
}

.note-input {
  width: 420rpx;
  height: 120rpx;
  font-size: 26rpx;
  text-align: right;
}

.category-card {
  margin-top: 18rpx;
  padding: 24rpx;
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #442d1b;
}

.card-link {
  font-size: 24rpx;
  color: #9e8469;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18rpx;
  margin-top: 20rpx;
}

.category-item {
  padding: 18rpx 10rpx;
  border-radius: 22rpx;
  background: #fff9f3;
  text-align: center;
  border: 2rpx solid transparent;
}

.category-item.selected {
  border-color: #ff8b1f;
  box-shadow: 0 10rpx 24rpx rgba(255, 139, 31, 0.14);
}

.category-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68rpx;
  height: 68rpx;
  margin: 0 auto;
  border-radius: 50%;
  color: #fff;
}

.category-name {
  display: block;
  margin-top: 12rpx;
  font-size: 24rpx;
  color: #553922;
}

.save-btn {
  margin-top: 28rpx;
  height: 92rpx;
  line-height: 92rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #ff8a1e 0%, #ffb12a 100%);
  color: #fff;
  font-size: 32rpx;
  font-weight: 700;
  box-shadow: 0 20rpx 40rpx rgba(255, 138, 30, 0.24);
}
</style>
