<script setup lang="ts">
import { onMounted, ref } from "vue";

import { createCategory, fetchCategories } from "@/services/api";
import type { CategoryResponse } from "@/types";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const activeType = ref<"income" | "expense">("expense");
const categoryData = ref<CategoryResponse>({
  system: [],
  custom: []
});
const newCategoryName = ref("");

async function loadData() {
  categoryData.value = await fetchCategories(user.value?.id, activeType.value);
}

async function submitCategory() {
  if (!newCategoryName.value.trim()) {
    uni.showToast({
      title: "请输入分类名称",
      icon: "none"
    });
    return;
  }

  await createCategory({
    userId: user.value?.id,
    name: newCategoryName.value.trim(),
    type: activeType.value
  });

  newCategoryName.value = "";
  await loadData();
  uni.showToast({
    title: "已添加",
    icon: "success"
  });
}

onMounted(() => {
  loadData();
});
</script>

<template>
  <view class="page">
    <view class="switcher">
      <text
        class="switch-item"
        :class="{ active: activeType === 'expense' }"
        @click="activeType = 'expense'; loadData()"
      >
        支出分类
      </text>
      <text
        class="switch-item"
        :class="{ active: activeType === 'income' }"
        @click="activeType = 'income'; loadData()"
      >
        收入分类
      </text>
    </view>

    <view class="card">
      <text class="card-title">系统分类</text>
      <view class="tag-wrap">
        <view
          v-for="item in categoryData.system"
          :key="`${item.type}-${item.name}`"
          class="tag"
          :style="{ backgroundColor: item.color }"
        >
          {{ item.name }}
        </view>
      </view>
    </view>

    <view class="card">
      <text class="card-title">自定义分类</text>
      <view class="tag-wrap">
        <view
          v-for="item in categoryData.custom"
          :key="item.id || item.name"
          class="tag"
          :style="{ backgroundColor: item.color }"
        >
          {{ item.name }}
        </view>
      </view>
    </view>

    <view class="card">
      <text class="card-title">添加自定义分类</text>
      <input v-model="newCategoryName" class="input" placeholder="例如：宠物、兴趣班、零食" />
      <button class="submit-btn" @click="submitCategory">添加自定义分类</button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx;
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

.card-title {
  display: block;
  font-size: 30rpx;
  font-weight: 700;
  color: #1f2937;
}

.tag-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-top: 20rpx;
}

.tag {
  padding: 14rpx 22rpx;
  border-radius: 999rpx;
  color: #fff;
  font-size: 24rpx;
}

.input {
  height: 84rpx;
  margin-top: 24rpx;
  padding: 0 24rpx;
  border-radius: 20rpx;
  background: #f7efe3;
  font-size: 28rpx;
}

.submit-btn {
  margin-top: 22rpx;
  height: 84rpx;
  line-height: 84rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #fff;
  font-size: 28rpx;
  font-weight: 700;
}
</style>
