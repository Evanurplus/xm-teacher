<template>
<div style="text-align: center; margin: 200px auto">
  <h1>404</h1>
  <div style="margin-bottom: 15px">页面不存在,请返回主页</div>
  <div>
    <el-button type="primary"  @click="goHome">返回主页</el-button>
  </div>

</div>
</template>

<script setup>

import {reactive} from "vue";
import router from "@/router/index.js";

const data = reactive({
  user: JSON.parse(localStorage.getItem('xm-user') || '{}'),
})

const goHome = () => {
  if (data.user.role === 'ADMIN') {
    router.push('/manager/home')
  }else{
    router.push('/front/home')
  }

}
</script>

<style scoped>

</style>