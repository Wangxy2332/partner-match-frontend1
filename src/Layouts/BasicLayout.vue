<script setup lang="ts" xmlns="">

import {useRoute, useRouter} from "vue-router";
import {ref} from "vue";
import routes from "../config/route.ts";

const router = useRouter();
const onClickleft = () => {

  router.back();
};
const onClickright = () =>{

  router.push('/Search')
};
const DEFAULT_TITLE = '伙伴匹配';
const title = ref(DEFAULT_TITLE);
const route = useRoute();

router.beforeEach((to, from) =>{
  const toPath = to.path;
 const route = routes.find((route)=>{
    return toPath === route.path;
  })
 title.value = route?.title ?? DEFAULT_TITLE;

})

</script>

<template>

  <van-nav-bar :title="title" left-text="" left-arrow
               @click-left="onClickleft"
               @click-right="onClickright">

  <template #right>
    <van-icon name="search" size="18"/>
  </template>
  </van-nav-bar>

  <div id="content">
    <router-view/>
  </div>


  <van-tabbar route>
<!--    <nav>-->
<!--      <routerLink to="/">Go to index</routerLink>-->

<!--      <routerLink to="/team">队伍</routerLink>-->
<!--    </nav>-->
    <van-tabbar-item replace to="/index" icon="home-o" name="Index">主页</van-tabbar-item>
    <van-tabbar-item replace to="/team" icon="search" name="Team">队伍</van-tabbar-item>
    <van-tabbar-item replace to="/user" icon="setting-o" name="User">用户</van-tabbar-item>
  </van-tabbar>
</template>

<style scoped>
#content{
  padding-bottom: 100px;
}
</style>