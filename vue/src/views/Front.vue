<template>
  <div>
   <div class="front-notice"><el-icon><Bell /></el-icon>公告：{{data.top}}</div>
    <div class="front-header-left" style="margin: 0 auto; font-size: 30px;font-weight: bold">
      <img src="@/assets/imgs/logo.png" alt="">
      <div class="title">新闻信息网站</div>
    </div>

    <div class="front-header">



      <div class="front-header-center">
        <el-menu :default-active="router.currentRoute.value.path" router mode="horizontal">
          <el-menu-item index="/front/home" style="width: 20%">学校要闻</el-menu-item>
          <el-menu-item index="/front/currentNews" style="width: 20%">时政新闻</el-menu-item>
          <el-menu-item index="/front/teachingFocus" style="width: 20%">教学聚焦</el-menu-item>
          <el-menu-item index="/front/person" style="width: 20%">个人中心</el-menu-item>
        </el-menu>
      </div>

      <div class="front-header-right" style=" width: 10%">
        <div v-if="!data.user.id">
          <el-button @click="router.push('/login')">登录</el-button>
          <el-button @click="router.push('/register')">注册</el-button>
        </div>
        <div v-else>
          <el-dropdown style="cursor: pointer; height: 60px">
            <div style=" display: flex; align-items: center">
              <img style="width: 40px; height: 40px; border-radius: 50%;" :src="data.user.avatar" alt="">
              <span style="margin-left: 5px;">{{ data.user.name }}</span><el-icon><arrow-down /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-if="data.user.role !== 'STUDENT'" @click="router.push('/manager/home')">后台管理</el-dropdown-item>
                <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>

    </div>

  </div>
  <div class="main-body">
    <RouterView @updateUser="updateUser" />
  </div>
</template>

<script setup>
import router from "@/router/index.js";
import {reactive} from "vue";
import request from "@/utils/request.js";
import {ElMessage} from "element-plus";

const data = reactive({
  user: JSON.parse(localStorage.getItem('xm-user') || '{}'),
  top:'',
  noticeData: [],
})

const logout = () => {
  localStorage.removeItem('xm-user')
  router.push('/login')
}

const updateUser = () => {
  data.user = JSON.parse(localStorage.getItem('xm-user') || '{}')
}

const loadNotice = () => {
  request.get('/notice/selectAll').then(res => {
    data.noticeData = res.data
    if (data.noticeData && data.noticeData.length > 0) {
      let i = 0
      data.top = data.noticeData[i].content
      setInterval(() => {
        data.top = data.noticeData[i].content
        i++
        if (i == data.noticeData.length) {
          i = 0
        }
      }, 2500)
    }
  })
}

loadNotice()

</script>
<style scoped>
@import "@/assets/css/front.css";
</style>
