<script setup lang="ts">
import {useRouter} from "vue-router";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showToast} from "vant";
import TeamCardList from "../components/TeamCardList.vue";
const router =useRouter();

const dojoinTeam = () => {


  console.log('加入队伍')
  router.push({
    path: '/team/add',
  })
}
const teamList = ref([]);

const listTeam =async (val = '') => {
  const res = await myAxios.get('/team/list/my/create', {
    params: {
      searchText: val,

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
</script>

<template>
<div id="page-team">

  <van-search v-model="searchText" placeholder="请输入搜索队伍" @search="onSearch" />
  <van-button type="primary" @click="dojoinTeam">创建队伍</van-button>
  <team-card-list :team-list="teamList"/>
</div>
  <!-- ✅ 修复空判断 -->
  <van-empty v-if="teamList?.length <1" description="数据为空" />
</template>

<style scoped>

</style>