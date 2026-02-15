<template>
  <div>
    <div class="card">你好，{{ data.user?.name }},欢迎使用本系统</div>
    <div style="margin-top: 10px;display: flex" >
      <div class="card" style="flex: 50%">
        <div style="font-weight: bold; font-size: 17px; padding: 10px 0 20px 10px">系统公告</div>
        <el-timeline style="max-width: 600px">
          <el-timeline-item
              v-for="(item,index) in data.noticeData"
              :key="index"
              :timestamp="item.time"
          >
            {{ item.content }}
          </el-timeline-item>
        </el-timeline>
      </div>
      <div style="flex: 50%"></div>
    </div>
  </div>

</template>

<script setup>


import {reactive} from "vue";
import request from "@/utils/request.js";
import {ElMessage} from "element-plus";

const data = reactive({
  user: JSON.parse(localStorage.getItem('xm-user') || '{}'),
  noticeData: [],
})

const loadNotice = () => {
  request.get('/notice/selectAll').then(res => {
    if (res.code == '200') {
      data.noticeData = res.data
    }else{
      ElMessage.error(res.msg)
    }

  })
}

loadNotice()
</script>

<style scoped>

</style>