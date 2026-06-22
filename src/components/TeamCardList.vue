<script setup lang="ts">
import {teamStatusEnum} from "../constant/team.ts";
import photo from '../assets/photo.jpg'
import myAxios from "../plugins/myAxios.ts";
import {getCurrentUser} from "../Services/user.ts";
import {onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {showToast} from "vant";
import type {teamType} from "../models/team";

interface TeamCardListProps {
  teamList: teamType[];
}
const joinTeamId = ref<string>('');
const currentUser = ref();
onMounted(async () => {
  currentUser.value = await getCurrentUser();
})
const router = useRouter();
const doUpdateUser = async (result) => {
  router.push({
    path: '/team/update',
    query: {
      id: result
    }
  })
}
const preJoinTeam = (team:teamType)=>{
  joinTeamId.value = team.id;
  if (team.status === 0){
    dojoinTeam()
  }else {
    showPassWordDialog.value = true;
  }
}
/*
@param id
@param password
 */
const dojoinTeam = async () => {
showPassWordDialog.value = true;
  if( !joinTeamId.value){
    return;
  }
  const res = await myAxios.post('team/join', {

    teamId: joinTeamId.value,
     passWord : passWord.value
  });
  if (res?.code === 0) {
    showToast('加入成功');
    doJoinCancle();
  } else {
    showToast('加入失败' + res.message);
  }
}

const props = withDefaults(defineProps<TeamCardListProps>(), {});
const doQuitTeam = async (id: number) => {
  const res = await myAxios.post('team/quit', {
    teamId: id
  });
  if (res?.code === 0) {
    showToast('操作成功');
  } else {
    showToast('操作成功' + res.message);
  }
}
const doDeleteTeam = async (id: number) => {
  const res = await myAxios.post('team/delete', {
    id,
  });
  if (res?.code === 0) {
    showToast('操作成功');
  } else {
    showToast('操作成功' + res.message);
  }
}
// 把枚举暴露给模板（必须加！）
const statusEnum = teamStatusEnum;
const showPassWordDialog = ref(false);
const passWord = ref<string>('');
const doJoinCancle= ()=>{
 joinTeamId.value = 0;
 passWord.value = '';
}
</script>

<template>
  <van-card
      v-for="team in props.teamList"
      :key="team.id"
      :thumb="photo"
      :desc="team.description"
      :title="team.name"
  >
    <template #bottom>
      <!-- 关键：给文字包一层，加 margin-bottom 让它不沉底 -->
      <div class="bottom-content">
        <div> 队伍人数:{{team.hasJoinNum}}/{{team.maxNum}}</div>
        <div v-if="team.expireTime">过期时间: {{ team.expireTime }}</div>
        <div>发布时间: {{ team.createTime }}</div>
      </div>

      <!-- 按钮放在最底部 ↓↓↓ -->
      <div class="bottom-buttons">
        <van-button v-if="team.userId !== currentUser?.id && !team.hasJoin" size="small" type="primary" plain
                    @click="preJoinTeam(team)">加入队伍
        </van-button>
        <van-button v-if="team.userId === currentUser?.id"
                    @click="doUpdateUser(team.id)" size="small" plain>更新队伍
        </van-button>
        <van-button v-if="team.hasJoin"
                    @click="doQuitTeam(team.id)" size="small" plain>退出队伍
        </van-button>
        <van-button v-if="team.userId === currentUser?.id"
                    @click="doDeleteTeam(team.id)" size="small" type="danger" plain>解散队伍
        </van-button>
        <van-dialog v-model:show="showPassWordDialog" title="请输入密码"
                    show-cancel-button
                    @confirm="dojoinTeam" @cancel="doJoinCancle">
          <van-field  v-model="passWord"  placeholder="请输入密码"/>
        </van-dialog>
      </div>
    </template>

  </van-card>

</template>

<style scoped>
/* 让上面的文字不沉底 */
.bottom-content {
  margin-bottom: 10px;
}

/* 按钮固定在最底部一行 */
.bottom-buttons {
  display: flex;
  gap: 10px;
}
</style>