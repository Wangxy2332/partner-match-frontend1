<script setup lang="ts">
import {onMounted, ref} from "vue";

defineOptions({
  name: 'User'
});
import { useRouter } from "vue-router";


import {getCurrentUser} from "../Services/user.ts";

const router = useRouter();

const user = ref();
onMounted(async () => {
  user.value = await getCurrentUser();

})
const toEdit = (editKey: string, editName: string, currentValue: string) => {
  router.push({
    path: '/user/edit',
    query: {
      editKey,
      editName,
      currentValue,
    }
  })
}
</script>

<template >
  <template v-if="user">
  <van-cell title="昵称" is-link to="/user/edit" :value="user.username" @click="toEdit('username','昵称',user.username)"/>
  <van-cell title="账号" is-link to="/user/edit" :value="user.userAccount" @click="toEdit('userAccount','账户',user.userAccount)"/>

  <!-- 修复头像 ✅ -->
  <van-cell title="头像" is-link to="/user/edit">
    <img
        :src="user.avatarUrl"
        alt="用户头像"
        style="width: 50px; height: 50px; border-radius: 50%"
/>
  </van-cell>

  <van-cell title="性别" is-link :value="user.gender" @click="toEdit('gender','性别',user.gender)"/>
  <van-cell title="电话" is-link to="/user/edit" :value="user.phone" @click="toEdit('phone','电话',String(user.phone))"/>
  <van-cell title="邮箱" is-link to="/user/edit" :value="user.email" @click="toEdit('email','邮箱',user.email)"/>
  <van-cell title="编号" :value="user.planetCode"/>
  <van-cell title="注册时间" :value="user.createTime"/>
  </template>

</template>

<style scoped>
</style>