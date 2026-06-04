<script setup lang="ts">
import { onMounted, ref } from "vue";

import { createLedgerEntry, fetchCategories } from "@/services/api";
import type { CategoryItem } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const type = ref<"income" | "expense">("expense");
const amount = ref("");
const note = ref("");
const memberName = ref("我");
const occurredAt = ref(new Date().toISOString().slice(0, 10));
const categories = ref<CategoryItem[]>([]);
const selectedCategory = ref("");

async function loadCategories() {
  const response = await fetchCategories(user.value?.id, type.value);
  categories.value = [...response.system, ...response.custom];

  if (!selectedCategory.value && categories.value[0]) {
    selectedCategory.value = categories.value[0].name;
  }
}

async function handleSave() {
  if (!amount.value || !selectedCategory.value) {
    uni.showToast({
      title: "请填写金额和分类",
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
    occurredAt: `${occurredAt.value}T12:00:00.000Z`,
    memberName: memberName.value
  });

  uni.showToast({
    title: "已保存",
    icon: "success"
  });

  setTimeout(() => {
    uni.switchTab({
      url: "/pages/ledger/index"
    });
  }, 500);
}

function goToCategories() {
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

    <view class="card">
      <text class="label">金额</text>
      <input v-model="amount" class="amount-input" type="digit" placeholder="0.00" />

      <text class="label">分类</text>
      <view class="tag-wrap">
        <view
          v-for="item in categories"
          :key="`${item.type}-${item.name}`"
          class="tag"
          :class="{ selected: selectedCategory === item.name }"
          @click="selectedCategory = item.name"
        >
          {{ item.name }}
        </view>
        <view class="tag tag-add" @click="goToCategories()">+ 自定义</view>
      </view>

      <text class="label">成员</text>
      <input v-model="memberName" class="text-input" placeholder="记账人" />

      <text class="label">日期</text>
      <input v-model="occurredAt" class="text-input" placeholder="YYYY-MM-DD" />

      <text class="label">备注</text>
      <textarea v-model="note" class="textarea" placeholder="写点备注，例如用途、地点、家庭成员..." />
    </view>

    <button class="save-btn" @click="handleSave">保存这笔记录</button>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 40rpx;
  background: linear-gradient(180deg, #f6f0e7 0%, #f3ede3 100%);
}

.switcher,
.card {
  border-radius: 28rpx;
  background: rgba(255, 250, 243, 0.95);
  box-shadow: 0 18rpx 40rpx rgba(88, 61, 22, 0.06);
}

.switcher {
  display: flex;
  padding: 10rpx;
}

.switch-item {
  flex: 1;
  padding: 18rpx 0;
  text-align: center;
  border-radius: 999rpx;
  color: #7a6c60;
}

.switch-item.active {
  background: #f7efe3;
  color: #b45309;
  font-weight: 700;
}

.card {
  margin-top: 20rpx;
  padding: 28rpx;
}

.label {
  display: block;
  margin-top: 22rpx;
  font-size: 26rpx;
  color: #7a6c60;
}

.amount-input,
.text-input,
.textarea {
  width: 100%;
  margin-top: 12rpx;
  padding: 0 22rpx;
  border-radius: 20rpx;
  background: #f7efe3;
}

.amount-input,
.text-input {
  height: 84rpx;
  font-size: 30rpx;
}

.textarea {
  height: 180rpx;
  padding-top: 18rpx;
  font-size: 28rpx;
}

.tag-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-top: 16rpx;
}

.tag {
  padding: 16rpx 24rpx;
  border-radius: 999rpx;
  background: #f7efe3;
  color: #6b7280;
  font-size: 24rpx;
}

.tag.selected {
  background: #d97706;
  color: #fff;
}

.tag-add {
  color: #b45309;
}

.save-btn {
  margin-top: 26rpx;
  height: 88rpx;
  line-height: 88rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #fff;
  font-size: 30rpx;
  font-weight: 700;
}
</style>
