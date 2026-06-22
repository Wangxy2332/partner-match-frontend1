<script setup lang="ts" xmlns="http://www.w3.org/1999/html">
import {useRouter} from "vue-router";
import {ref} from 'vue';
import {showToast} from "vant";
import myAxios from "../plugins/myAxios.ts";


const router = useRouter();
const initFormData = {
  "name": "",
  "description": "",
  "expireTime": "",
  "maxNum": 3,
  "password": "",
  "status": 0,
  "userId": 0
}

const addTeamData = ref({...initFormData});
// const show = ref(false) // 是否开启弹出框

const onConfirmTime = (value) => {
  // datetime 类型返回：年、月、日、时、分
  const [year, month, day, hour, minute] = value.selectedValues;
  console.log(value);
  // 【关键】给后端传完整的时间格式：YYYY-MM-DD HH:mm:ss
  // 赋值
  addTeamData.value.expireTime = `${year}-${month}-${day} 00:00:00`;


  console.log('时间选择器返回的时间：', addTeamData.value.expireTime);
  // 关闭弹窗
  showPicker.value = false;
};


// 必须加 ref！！！
const minDate = ref(new Date());
const showPicker = ref(false);


const onSubmit = async () => {
  const postData = {
    ...addTeamData.value,
    status: Number(addTeamData.value.status)
  }
  const res = await myAxios.post('team/add', postData);
if (res?.code === 0 && res.data){
  showToast('创建成功');
  router.push({
    path:('/team'),
      replace:true
    });
  }else {
  showToast({
    message: '创建失败',
    icon: 'error', // 错误图标
    duration: 2000
  });
}
};
</script>

<template>
  <div id="teamAddPage">

    <van-form @submit="onSubmit">
      <van-cell-group >
        <van-field
            v-model="addTeamData.name"
            name="name"
            label="队伍名"
            placeholder="请输入队伍名"
            :rules="[{ required: true, message: '请填写队伍名' }]"
        />
        <van-field
            v-if="Number(addTeamData.status) === 2"
            v-model="addTeamData.password"
            type="password"
            name="密码"
            label="队伍密码"
            placeholder="队伍密码"
            :rules="[{ required: true, message: '请填写队伍密码' }]"
        />
        <van-field
            v-model="addTeamData.description"
            rows="4"
            autosize
            label="队伍描述"
            type="textarea"
            placeholder="请输入队伍描述"
        />

        <van-field
            is-link
            readonly
            name="datePicker"
            label="时间选择"
            :placeholder="addTeamData.expireTime || '请选择过期时间'"
            @click="showPicker = true"
        />
        <van-popup v-model:show="showPicker" position="bottom">
          <van-date-picker
              type="datetime"
              :min-date="minDate"
              @confirm="onConfirmTime"
              @cancel="showPicker = false"
          />
        </van-popup>
        <div class="max-num-row">
          <van-field
              v-model="addTeamData.maxNum"
              name="maxNum"
              label="最大人数"
              placeholder="请输入最大人数"
              style="width: 100px"
              :rules="[{ required: true, message: '请填写最大人数' }]"
              readonly
          />
          <van-stepper v-model="addTeamData.maxNum"  max="10" min="3"/>
        </div>

        <div class="field-row">
          <van-field
              name="status"
              label="队伍状态"
              style="width: 110px"
              readonly

          />
          <van-radio-group v-model="addTeamData.status" direction="horizontal">
            <van-radio name="0">公开</van-radio>
            <van-radio name="1">私有</van-radio>
            <van-radio name="2">加密</van-radio>
          </van-radio-group>
        </div>


      </van-cell-group>

      <div style="margin: 16px;">
        <van-button round block type="primary" native-type="submit">
          提交
        </van-button>
      </div>
    </van-form>

  </div>
</template>

<style scoped>
 .van-field {
  width: 100%;
}
.max-num-row {
  display: flex;
  align-items: center;
}
/* 让 van-field 占满剩余空间，stepper 在右侧 */
.max-num-row :deep(.van-field) {
  flex: 1;
}
.field-row {
  display: flex;
  align-items: center;  /* 垂直居中 */
  gap: 10px;            /* 两个模块之间的间距 */
}
</style>
