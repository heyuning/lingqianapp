<script setup lang="ts">
import { ref } from "vue";

import { loginWithWechat } from "@/utils/auth";

const loading = ref(false);

function icon(file: string) {
  return `/static/icons/${file}`;
}

async function handleLogin() {
  loading.value = true;

  try {
    await loginWithWechat();
    uni.reLaunch({ url: "/pages/index/index" });
  } catch (error) {
    console.error(error);
    uni.showToast({
      title: "登录失败，请稍后重试",
      icon: "none"
    });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <view class="page">
    <view class="brand-wrap">
      <text class="brand">家庭记账</text>
      <text class="brand-home">⌂</text>
      <text class="slogan">记录每一笔，守护每一个家</text>
    </view>

    <view class="feature-row">
      <view class="feature-item">
        <image class="feature-icon" :src="icon('feature-safe.png')" mode="aspectFit" />
        <text class="feature-title">数据安全</text>
        <text class="feature-desc">多重加密保护</text>
      </view>
      <view class="feature-item">
        <image class="feature-icon" :src="icon('feature-family.png')" mode="aspectFit" />
        <text class="feature-title">家庭共享</text>
        <text class="feature-desc">多人共同记账</text>
      </view>
      <view class="feature-item">
        <image class="feature-icon" :src="icon('feature-chart.png')" mode="aspectFit" />
        <text class="feature-title">清晰报表</text>
        <text class="feature-desc">收支一目了然</text>
      </view>
    </view>

    <view class="hero-card">
      <view class="family-illustration">
        <view class="family-circle family-circle--left"></view>
        <view class="family-circle family-circle--middle"></view>
        <view class="family-circle family-circle--right"></view>
      </view>
    </view>

    <button class="login-btn" :loading="loading" @click="handleLogin">微信一键登录</button>
    <text class="agreement">登录即代表同意《用户协议》和《隐私政策》</text>
  </view>
</template>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 48rpx 36rpx 72rpx;
  background:
    radial-gradient(circle at top center, rgba(255, 179, 71, 0.18), transparent 38%),
    linear-gradient(180deg, #fff9f1 0%, #fffdf9 100%);
}

.brand-wrap {
  margin-top: 120rpx;
  text-align: center;
}

.brand {
  font-size: 76rpx;
  font-weight: 800;
  color: #4b2e16;
}

.brand-home {
  margin-left: 10rpx;
  font-size: 58rpx;
  color: #ff8a1e;
}

.slogan {
  display: block;
  margin-top: 20rpx;
  font-size: 30rpx;
  color: #6f5337;
  letter-spacing: 2rpx;
}

.feature-row {
  display: flex;
  justify-content: space-between;
  gap: 18rpx;
  margin-top: 84rpx;
}

.feature-item {
  flex: 1;
  text-align: center;
}

.feature-icon {
  display: block;
  width: 56rpx;
  height: 56rpx;
  margin: 0 auto;
}

.feature-title {
  display: block;
  margin-top: 18rpx;
  font-size: 30rpx;
  font-weight: 600;
  color: #53361f;
}

.feature-desc {
  display: block;
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #9b8166;
}

.hero-card {
  margin-top: 66rpx;
  padding: 24rpx;
  border-radius: 40rpx;
  background: linear-gradient(180deg, #fff7ee 0%, #fff2dd 100%);
  box-shadow: 0 24rpx 60rpx rgba(255, 153, 38, 0.12);
}

.family-illustration {
  position: relative;
  height: 520rpx;
  border-radius: 30rpx;
  background:
    radial-gradient(circle at 20% 80%, rgba(190, 220, 180, 0.95), rgba(190, 220, 180, 0) 22%),
    linear-gradient(180deg, #fffaf4 0%, #ffe9ca 100%);
  overflow: hidden;
}

.family-circle {
  position: absolute;
  bottom: 50rpx;
  border-radius: 50%;
  background: linear-gradient(180deg, #c97a38 0%, #9e5a2e 100%);
}

.family-circle--left {
  left: 90rpx;
  width: 170rpx;
  height: 220rpx;
}

.family-circle--middle {
  left: 260rpx;
  width: 180rpx;
  height: 250rpx;
  background: linear-gradient(180deg, #ffb163 0%, #d37b38 100%);
}

.family-circle--right {
  right: 90rpx;
  width: 170rpx;
  height: 220rpx;
}

.login-btn {
  margin-top: 84rpx;
  height: 96rpx;
  line-height: 96rpx;
  border: none;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #ff8a1e 0%, #ffb12a 100%);
  color: #fff;
  font-size: 34rpx;
  font-weight: 700;
  box-shadow: 0 20rpx 40rpx rgba(255, 138, 30, 0.24);
}

.agreement {
  display: block;
  margin-top: 28rpx;
  text-align: center;
  font-size: 24rpx;
  color: #9c866f;
}
</style>
