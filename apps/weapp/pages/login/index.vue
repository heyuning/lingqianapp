<script setup lang="ts">
import { ref } from "vue";

import { loginWithWechat } from "@/utils/auth";

const loading = ref(false);

async function handleLogin() {
  loading.value = true;

  try {
    await loginWithWechat();
    uni.switchTab({
      url: "/pages/index/index"
    });
  } catch (error) {
    console.error(error);
    uni.showToast({
      title: "登录失败",
      icon: "none"
    });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <view class="page">
    <view class="hero-card">
      <text class="brand">家庭记账</text>
      <text class="title">把一家人的每一笔收支都看得明明白白</text>
      <text class="desc">支持家庭共享账本、月度统计和自定义分类，先登录再开始记录。</text>

      <view class="feature-list">
        <text class="feature-item">· 每月账本自动归档</text>
        <text class="feature-item">· 统计页快速看消费结构</text>
        <text class="feature-item">· 分类可自定义扩展</text>
      </view>

      <button class="login-btn" :loading="loading" @click="handleLogin">微信一键登录</button>
      <text class="tip">登录仅用于识别你的家庭账本和同步数据</text>
    </view>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 40rpx 28rpx;
  background:
    radial-gradient(circle at top left, rgba(132, 204, 22, 0.16), transparent 30%),
    radial-gradient(circle at top right, rgba(217, 119, 6, 0.22), transparent 32%),
    linear-gradient(180deg, #f7f1e7 0%, #f2eadf 100%);
}

.hero-card {
  margin-top: 120rpx;
  padding: 42rpx 34rpx;
  border-radius: 36rpx;
  background: rgba(255, 250, 243, 0.96);
  box-shadow: 0 24rpx 60rpx rgba(88, 61, 22, 0.09);
}

.brand {
  display: block;
  font-size: 28rpx;
  color: #b45309;
  letter-spacing: 4rpx;
}

.title {
  display: block;
  margin-top: 18rpx;
  font-size: 52rpx;
  line-height: 1.34;
  font-weight: 700;
  color: #1f2937;
}

.desc {
  display: block;
  margin-top: 18rpx;
  font-size: 28rpx;
  line-height: 1.8;
  color: #6b7280;
}

.feature-list {
  margin-top: 30rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: #f7efe3;
}

.feature-item {
  display: block;
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #5b6472;
}

.login-btn {
  margin-top: 40rpx;
  height: 88rpx;
  line-height: 88rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #fffdf8;
  font-size: 30rpx;
  font-weight: 700;
}

.tip {
  display: block;
  margin-top: 20rpx;
  text-align: center;
  font-size: 24rpx;
  color: #8b7360;
}
</style>
