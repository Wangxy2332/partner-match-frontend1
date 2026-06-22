<script setup lang="ts">
import {onMounted, ref} from "vue";

defineOptions({
  name: 'User'
});
import { useRouter } from "vue-router";


import {getCurrentUser} from "../Services/user.ts";

const router = useRouter();
onMounted(async () => {
  user.value = await getCurrentUser();

})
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

<!--<template >-->
<!--  <template v-if="user">-->
<!--    <van-cell title="当前用户" :value="user?.username" />-->
<!--    <van-cell title="修改信息" is-link url="/user/update" />-->
<!--    <van-cell title="我创建的队伍" is-link to="/user/team/create" />-->
<!--    <van-cell title="我加入的队伍" is-link to="/user/team/join" />-->
<!--  </template>-->

<!--</template>-->

<!--<style scoped>-->
<!--</style>-->
<template>
  <template v-if="user">
    <van-cell-group>
      <van-cell
          title="当前用户"
          :value="user?.username"
          title-style="text-align: left;"
      />
      <van-cell
          title="修改信息"
          is-link
          to="/user/update"
          title-style="text-align: left;"
      />
      <van-cell
          title="我创建的队伍"
          is-link
          to="/user/team/create"
          title-style="text-align: left;"
      />
      <van-cell
          title="我加入的队伍"
          is-link
          to="/user/team/join"
          title-style="text-align: left;"
      />
    </van-cell-group>
  </template>
</template>