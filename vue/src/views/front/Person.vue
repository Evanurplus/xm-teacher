<template>
<div style="width: 40%; margin: 60px auto"  class="card">
  <el-form ref="form" :model="data.user" label-width="70px">

    <div style="text-align: center; margin-bottom: 20px">
      <el-upload
          :action="baseUrl+'/files/upload'"
          :on-success="handleFileUpload"
          :show-file-list="false"
          class="avatar-uploader"
      >
        <img v-if="data.user.avatar" :src="data.user.avatar" class="avatar" />
        <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
      </el-upload>
    </div>

    <el-form-item prop="username" label="用户名">
      <el-input disabled="false" v-model="data.user.username" placeholder="请输入用户名"></el-input>
    </el-form-item>

    <el-form-item prop="password" label="密码">
      <el-input v-model="data.user.password"  placeholder="请输入密码" show-password></el-input>
    </el-form-item>



    <el-form-item prop="name" label="昵称">
      <el-input v-model="data.user.name" placeholder="请输入昵称"></el-input>
    </el-form-item>


    <el-form-item prop="phone" label="电话">
      <el-input v-model="data.user.phone" placeholder="请输入电话"></el-input>
    </el-form-item>

    <el-form-item prop="email" label="邮箱">
      <el-input v-model="data.user.email" placeholder="请输入邮箱"></el-input>
    </el-form-item>
    <div style="text-align: center;">
      <el-button type="primary" @click="update">保 存</el-button>
    </div>
  </el-form>
</div>
</template>

<script setup>

import {reactive} from "vue";
import request from "@/utils/request.js";
import {ElMessage} from "element-plus";

const baseUrl = import.meta.env.VITE_BASE_URL

const data = reactive({
  user: JSON.parse(localStorage.getItem('xm-user') || '{}'),
})

// 上传头像
const handleFileUpload = (res) => {
  data.user.avatar = res.data
}

const emit = defineEmits(['updateUser'])

const update = () => {
  if (data.user.role === 'USER') {
    request.put('/student/update', data.user).then(res => {
      if (res.code === '200') {
        ElMessage.success('更新成功')
        localStorage.setItem('xm-user', JSON.stringify(data.user))
        emit('updateUser')
      } else {
        ElMessage.error(res.msg)
      }
    })
  }

}

</script>

<style scoped>

.avatar-uploader{
  height: 178px;

}

.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>