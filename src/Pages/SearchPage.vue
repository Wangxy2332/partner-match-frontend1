<script setup lang="ts">
import { ref } from 'vue';
import {useRouter} from "vue-router";
defineOptions({
  name: 'SearchPage'
});

const searchText = ref('');
const onSearch = (val:any) => {
  const matchTagIds = tagList
      .flatMap(parentTag => parentTag.children || [])
      .filter(item => item.text.includes(searchText.value))
      .map(item => Number(item.id)); // 核心：string → number

  activeIds.value = matchTagIds;
}
//flatMap扁平化处理数据元素，也就是将子元素全部拼接在一起

const onCancel = () => {
  searchText.value = '';
}
//已选中的标签
const activeIds = ref([]);
const activeIndex = ref(0);
const tagList = [
  {
    text: '性别',
    children: [
      { text: '男', id: '男' },
      { text: '女', id: '女' },

    ],
  },
  {
    text: '年级',
    children: [
      { text: '大一', id: '大一'},
      { text: '大二', id: '大二' },
      { text: '大三', id: '大三 '},
      { text: '大四', id: '大四' },
    ],
  },
  {
    text: '方向',
    children: [
      { text: '前端', id: '前端' },
      { text: '后端', id: '后端' },
      { text: '全栈', id: '全栈' },
    ],
  },
  {
    text: '技术',
    children: [
      { text: 'java', id: 'java' },
      { text: 'python', id: 'python'},
      { text: 'vue3', id: 'vue3' },
      { text: 'json', id: 'json' },
      { text: 'c++', id: 'c++' },
      { text: 'idea', id: 'idea' },
      { text: 'code', id: 'code' },

    ],
  },
  {
    text: '当前状态',
    children: [
      { text: '自学ing', id: '自学ing' },
      { text: '求职ing', id: '求职ing'},

    ],
  },

    ]
const doClose = (tag:any) => {
  activeIds.value = activeIds.value.filter(item => {

    return item !== tag;
  })
}
/*
执行搜索后
 */
const router = useRouter();
const doSearchResult = () => {
router.push({
  path: `/user/list`,//页面路径要对应好，否则进入错页面；
  query: {
    tags:activeIds.value

  }
});
}
</script>

<template>
  <form action="/">
    <van-search
        v-model="searchText"
        show-action
        placeholder="请输入搜索关键词"
        @search="onSearch"
        @cancel="onCancel"
    />
  </form>

  <van-divider content-position="left">已选标签</van-divider>
  <div v-if="activeIds.length === 0"> 请选择标签</div>



  <van-space :size="20" style="padding:0 20px" >
    <van-tag v-for="tag in activeIds"  closeable size="small" type="primary" @close="doClose(tag)">
      {{tag}}
    </van-tag>
  </van-space>
  <van-divider content-position="left">选择标签</van-divider>
  <van-tree-select
      v-model:active-id="activeIds"
      v-model:main-active-index="activeIndex"
      :items="tagList"
  />
  <van-button type="primary" @click="doSearchResult">搜索</van-button>
</template>

<style scoped>


</style>
