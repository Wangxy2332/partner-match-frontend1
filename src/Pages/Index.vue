<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { showToast } from "vant";
import myAxios from "../plugins/myAxios.ts";
import type { userType } from "../models/user";
import UserCardList from "../components/UserCardList.vue";

// 加载状态（传给子组件显示骨架屏）
const loading = ref(true);
// 展示列表
const userList = ref<userType[]>([]);
// 原始推荐数据（关闭开关恢复用）
const originalUserList = ref<userType[]>([]);
// 匹配开关
const isMatchMode = ref(false);

// 页面加载获取推荐用户
onMounted(async () => {
  loading.value = true;
  try {
    const res = await myAxios.get("/user/recommend", {
      params: {
        pageSize: 10,
        pageNum: 1,
      },
    });

    const pageData = res.data || {};
    const userListData = pageData.records || [];

    const finalList = userListData.map((user: userType) => {
      if (user.tags && typeof user.tags === "string") {
        try {
          user.tags = JSON.parse(user.tags);
        } catch (e) {
          user.tags = [];
        }
      }
      return user;
    });

    userList.value = finalList;
    originalUserList.value = finalList;
  } catch (err) {
    console.error("请求失败", err);
    showToast("请求失败");
  } finally {
    loading.value = false;
  }
});

// 执行匹配
const doMatch = async () => {
  if (loading.value) return;
  loading.value = true;

  try {
    const res = await myAxios.get("/user/match", {
      params: { num: 10 },
    });

    console.log("匹配结果：", res.data);

    // ✅ 99% 后端都是返回这个，不是直接 res.data
    let matchData = res.data.records || res.data || [];

    matchData = matchData.map((user: userType) => {
      if (user.tags && typeof user.tags === "string") {
        try {
          user.tags = JSON.parse(user.tags);
        } catch (e) {
          user.tags = [];
        }
      }
      return user;
    });

    userList.value = matchData;
    showToast("匹配成功！");
  } catch (err) {
    console.error("匹配失败", err);
    showToast("匹配失败");
  } finally {
    loading.value = false;
  }
};

// 监听开关 → 自动切换筛选
watch(isMatchMode, (newVal) => {
  if (newVal) {
    doMatch();
  } else {
    userList.value = originalUserList.value;
    showToast("已退出匹配模式");
  }
});
</script>

<template>
  <van-cell center title="共同爱好匹配">
    <template #right-icon>
      <van-switch v-model="isMatchMode" size="24" />
    </template>
  </van-cell>

  <!-- ✅ 关键：必须传 loading 和 userList -->
  <user-card-list :loading="loading" :user-list="userList" />

  <van-empty v-if="userList.length === 0" description="暂无数据" />
</template>