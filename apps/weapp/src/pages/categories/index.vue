<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import AppIcon from "@/components/AppIcon.vue";
import { createCategory, fetchCategories } from "@/services/api";
import type { CategoryResponse } from "@/types";
import { categoryIconOptions, getCategoryIcon, normalizeCategoryIcon } from "@/utils/icons";
import { getStoredUser } from "@/utils/storage";

const user = ref(getStoredUser());
const activeType = ref<"income" | "expense">("expense");
const categoryData = ref<CategoryResponse>({
  system: [],
  custom: []
});
const newCategoryName = ref("");
const selectedColor = ref("#9b68f5");
const selectedIcon = ref("a-174_yongcan");

const colorOptions = ["#ff7a1a", "#ffb81a", "#56bf70", "#4d8df7", "#9b68f5", "#ef70b7", "#d89166", "#8f8f8f"];

const systemCategories = computed(() => categoryData.value.system.filter((item) => item.type === activeType.value));
const customCategories = computed(() => categoryData.value.custom.filter((item) => item.type === activeType.value));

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
    type: activeType.value,
    color: selectedColor.value,
    icon: normalizeCategoryIcon(selectedIcon.value)
  });

  uni.showToast({
    title: "添加成功",
    icon: "success"
  });

  newCategoryName.value = "";
  await loadData();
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
      <view class="section-head">
        <text class="section-title">系统分类</text>
        <text class="section-link">管理</text>
      </view>
      <view class="category-grid">
        <view v-for="item in systemCategories" :key="item.name" class="manage-item">
          <view class="manage-icon" :style="{ backgroundColor: item.color }">
            <AppIcon :glyph="getCategoryIcon(item.icon)" family="classification" size="32rpx" color="#ffffff" />
          </view>
          <view class="manage-main">
            <text class="manage-name">{{ item.name }}</text>
            <text class="manage-desc">默认分类</text>
          </view>
        </view>
      </view>
    </view>

    <view class="card">
      <view class="section-head">
        <text class="section-title">自定义分类</text>
        <text class="section-link">编辑</text>
      </view>
      <view v-for="item in customCategories" :key="item.id || item.name" class="custom-row">
        <view class="custom-left">
          <view class="manage-icon manage-icon--light" :style="{ backgroundColor: `${item.color}20` }">
            <AppIcon :glyph="getCategoryIcon(item.icon)" family="classification" size="32rpx" :color="item.color" />
          </view>
          <view>
            <text class="manage-name">{{ item.name }}</text>
            <text class="manage-desc">自定义分类</text>
          </view>
        </view>
        <text class="custom-more">···</text>
      </view>
    </view>

    <view class="card add-card">
      <text class="section-title">添加自定义分类</text>
      <input
        v-model="newCategoryName"
        class="name-input"
        maxlength="8"
        placeholder="请输入分类名称，例如健身、旅行"
      />

      <text class="picker-label">选择图标</text>
      <view class="icon-grid">
        <view
          v-for="icon in categoryIconOptions"
          :key="icon"
          class="icon-item"
          :class="{ selected: selectedIcon === icon }"
          @click="selectedIcon = icon"
        >
          <AppIcon :glyph="getCategoryIcon(icon)" family="classification" size="34rpx" color="#5b412f" />
        </view>
      </view>

      <text class="picker-label">选择颜色</text>
      <view class="color-row">
        <view
          v-for="color in colorOptions"
          :key="color"
          class="color-item"
          :class="{ selected: selectedColor === color }"
          :style="{ backgroundColor: color }"
          @click="selectedColor = color"
        ></view>
      </view>

      <button class="submit-btn" @click="submitCategory">添加自定义分类</button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 24rpx;
  background:
    radial-gradient(circle at top center, rgba(255, 179, 71, 0.14), transparent 30%),
    linear-gradient(180deg, #fff9f1 0%, #fffdf9 100%);
}

.switcher,
.card {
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

.card {
  margin-top: 20rpx;
  padding: 24rpx;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #422b1a;
}

.section-link,
.picker-label {
  font-size: 24rpx;
  color: #9f856b;
}

.picker-label {
  display: block;
  margin-top: 22rpx;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18rpx;
  margin-top: 20rpx;
}

.manage-item,
.custom-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22rpx;
  border-radius: 22rpx;
  background: #fff9f3;
}

.custom-row + .custom-row {
  margin-top: 16rpx;
}

.custom-left {
  display: flex;
  align-items: center;
  gap: 18rpx;
}

.manage-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  color: #fff;
}

.manage-icon--light {
  color: inherit;
}

.manage-main {
  flex: 1;
}

.manage-name {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #4b301a;
}

.manage-desc {
  display: block;
  margin-top: 8rpx;
  font-size: 22rpx;
  color: #a18a73;
}

.custom-more {
  font-size: 28rpx;
  color: #b49b83;
}

.name-input {
  height: 86rpx;
  margin-top: 20rpx;
  padding: 0 24rpx;
  border-radius: 20rpx;
  background: #fff9f3;
  font-size: 26rpx;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16rpx;
  margin-top: 18rpx;
}

.icon-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 68rpx;
  border-radius: 20rpx;
  background: #fff8ef;
  border: 2rpx solid transparent;
}

.icon-item.selected {
  border-color: #ff8b1f;
  box-shadow: 0 10rpx 24rpx rgba(255, 139, 31, 0.14);
}

.color-row {
  display: flex;
  gap: 18rpx;
  margin-top: 18rpx;
  flex-wrap: wrap;
}

.color-item {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  border: 4rpx solid transparent;
}

.color-item.selected {
  border-color: #fff;
  box-shadow: 0 0 0 2rpx #ff8b1f;
}

.submit-btn {
  margin-top: 30rpx;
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
