<script setup lang="ts">

import {useRoute} from "vue-router";
import {onMounted, ref} from "vue";

import {showToast} from "vant";
import myAxios from "../plugins/myAxios.ts";
import type {userType} from "../models/user";
import qs from 'qs';
import UserCardList from "../components/UserCardList.vue";
//解析功能

const userList = ref<userType[]>([]);
const route = useRoute();
const {tags} = route.query;




onMounted(async () => {

  const tagList = Array.isArray(tags) ? tags : [tags || ''];

  if (!tagList || tagList.length === 0 || !tagList[0]) {
    showToast('标签参数不存在');
    return;
  }
  try {
    // 1. 发送请求
    const res = await myAxios.get('/user/search/tags', {
      params: { tagNameList: tagList as string[] },
      paramsSerializer: (params) => {
        return qs.stringify(params, { indices: false });
      },
    });

    console.log('请求成功', res);
    showToast('请求成功');

    // 2. 获取后端返回的用户列表
    let userListData: userType[] = res?.data || [];


    userListData = userListData.map((user) => {
      // 正确判断：tags 存在 并且 是字符串类型
      if (user.tags && typeof user.tags === 'string') {
        try {
          // 安全解析 JSON 字符串为数组
          user.tags = JSON.parse(user.tags);
        } catch (e) {
          // 解析失败给空数组兜底
          user.tags = [];
        }
      }
      return user;
    });
    // 4. 赋值给响应式数据
    userList.value = userListData;
    console.log('处理后的用户列表:', userList.value);

  } catch (err) {
    console.error('请求失败', err);
    showToast('请求失败');
  }

});


</script>

<template>


  <user-card-list  :user-list="userList"></user-card-list>

  <van-empty v-if="! userList ||userList.length<1" description="数据为空" ></van-empty>
</template>

<style scoped>


</style>
