<template>
  <div class="manager-container">
    <div class="manager-header">


      <div class="manager-header-left">
<!--        <img src="@/assets/imgs/logo.png" />-->
        <div class="title">基于SSM框架的教师课程管理系统</div>
      </div>

      <div class="manager-header-center" style="width: 15%;padding-left: 30px">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/manager/home' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>
            {{ router.currentRoute.value.meta.title}}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>


      <div class="manager-header-right" style="width: 15%; text-align: right">
        <el-dropdown style="cursor: pointer">
          <div style="padding-right: 20px; align-items: center;display: flex">
            <img :src="data.user.avatar" alt="">
            <span style="margin-left: 5px;">{{ data.user.name }}</span><el-icon><arrow-down /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="router.push('/manager/person')">个人信息</el-dropdown-item>
              <el-dropdown-item @click="router.push('/manager/password')">修改密码</el-dropdown-item>
              <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <!-- 下面部分开始 -->
    <div style="display: flex">
      <div class="manager-main-Left">
        <el-menu
            router="true"
            :default-active="router.currentRoute.value.path"
            class="el-menu-vertical-demo"
            @open="handleOpen"
            @close="handleClose"
        >
          <el-menu-item index="/manager/home">
            <el-icon><HomeFilled /></el-icon>
            <span slot="title">系统首页</span>
          </el-menu-item>

          <el-menu-item index="/manager/course">
            <el-icon><Notebook /></el-icon>
            <span slot="title">课程管理</span>
          </el-menu-item>

          <el-sub-menu index="3" v-if="data.user.role == 'ADMIN'">
            <template #title>
              <el-icon><Menu /></el-icon>
              <span>信息管理</span>
            </template>
            <el-menu-item index="/manager/user">教师信息</el-menu-item>
<!--            <el-menu-item index="/manager/teacher">教师信息</el-menu-item>-->

            <el-menu-item index="/manager/admin">管理员信息</el-menu-item>

          </el-sub-menu>

        </el-menu>
      </div>

      <div class="manager-main-right">
        <RouterView  @updateUser="updateUser"/>
      </div>
    </div>
  </div>
  <!-- 下面部分结束 -->
</template>


<script setup>
import router from "@/router/index.js";
import {reactive} from "vue";
import {ElMessage} from "element-plus";

const data = reactive({
  user: JSON.parse(localStorage.getItem('xm-user') || '{}')
})

const logout = () => {
  localStorage.removeItem('xm-user')
  router.push('/login')
}

const updateUser = () => {
  data.user = JSON.parse(localStorage.getItem('xm-user') || '{}')
}

if (!data.user.id) {
  logout()
  ElMessage.error('请先登录!')
}
</script>

<style scoped>
@import "@/assets/css/manager.css";
</style>