<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import { ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showToast} from "vant";
import {getCurrentUser} from "../Services/user.ts";
import {setCurrentUserState} from "../states/user.ts";
import {getEditUser} from "../Services/editUser.ts";


const router = useRouter();
const route = useRoute();
const editUser = ref({
  editKey: route.query.editKey,
  currentValue: route.query.currentValue,
  editName: route.query.editName,
});



  const onSubmit = async () => {
    const currentUser= await getCurrentUser();
    if (!currentUser) {
      showToast('用户未登录');
      return
    }
    const res = await myAxios.post('/user/update', {
      'id': currentUser.id,
      [editUser.value.editKey as string]: editUser.value.currentValue,
    })
    console.log(res, '更新请求')
    if (res.code === 0 && res.data>0){
      setCurrentUserState(await getEditUser())
      showToast('操作成功');
      router.back();
    }else {
      showToast({
        message: '请求失败',
        icon: 'error', // 错误图标
        duration: 2000
      });
    }
  };



// 1. 先导入


// 2. 调用成功


// 3. 调用失败（你要的）

</script>


<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="editUser.currentValue"
          :name="editUser.editKey"
          :label="editUser.editName"
          :placeholder="`请输入${editUser.editName}`"/>


    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        提交
      </van-button>
    </div>
  </van-form>
</template>

<style scoped>

</style>