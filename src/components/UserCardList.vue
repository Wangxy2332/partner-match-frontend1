<script setup lang="ts">


import type {userType} from "../models/user";

interface UserCardListProps {
  loading: boolean;
  userList: userType[];

}
const props = withDefaults(defineProps<UserCardListProps>(),{
loading: false,

});

</script>

<template>
  <van-skeleton title avatar :row="3" :loading="props.loading" v-for="user in props.userList">
  <van-card
      :key="user.id"
      :desc="user.profile"
      :title="user.username"
      :thumb="user.avatarUrl"
  >
    <!-- 循环展示用户标签 -->
    <template #tags>
      <van-tag
          v-for="tag in user.tags"
          :key="tag"
          plain
          type="primary"
          style="margin-right: 5px"
      >
        {{ tag }}
      </van-tag>
    </template>

    <template #footer>
      <van-button size="mini">关注</van-button>
      <van-button size="mini">私信</van-button>
    </template>

  </van-card>
  </van-skeleton>
</template>


<style scoped>

</style>
