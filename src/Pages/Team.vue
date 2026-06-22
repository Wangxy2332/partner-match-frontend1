<script setup lang="ts">
import {useRouter} from "vue-router";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showToast} from "vant";
import TeamCardList from "../components/TeamCardList.vue";
const router =useRouter();

const toAddTeam = () => {


  console.log('加入队伍')
  router.push({
    path: '/team/add',
  })
}
const teamList = ref([]);

/*
 * @param: val
 * @param: status 0公开 1私密 2加密
 */
const listTeam =async (val = '',status = 0) => {
  teamList.value = [];
  const res = await myAxios.get('/team/list', {
    params: {
      searchText: val,
      status,
    }
  });
  if (res?.code === 0){
    teamList.value = res.data;

  }else {
    showToast('获取队伍列表失败');

  }
}
const searchText = ref('');
const onSearch = async () => {
  await listTeam(searchText.value);
}
onMounted(async () => {
   await listTeam();
})
const active = ref('public');
const onTabChange = async (name: any) => {
  if (name === 'public') {
    await listTeam(searchText.value, 0);
  } else(name === 'private')
  {
    await listTeam(searchText.value, 2);
  }
};
</script>

<template>
<div id="page-team">

  <van-search v-model="searchText" placeholder="请输入搜索队伍" @search="onSearch" />
  <van-tabs v-model:active="active" @change="onTabChange">
    <van-tab title="公开 " name="public"/>
    <van-tab title="加密 " name="private"/>

  </van-tabs>
  <van-button class="add-button" type="primary" icon="plus"  @click="toAddTeam"></van-button>
  <team-card-list :team-list="teamList"/>
  <van-empty v-if="teamList?.length <1" description="数据为空" />
</div>
  <!-- ✅ 修复空判断 -->

</template>

<style scoped>

</style>