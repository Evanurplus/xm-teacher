<template>
<div class="main-content">
<!--  轮播图-->
  <div class="carousel">
    <el-carousel height="450px">
      <el-carousel-item v-for="item in data.images" :key="item">
        <img :src="item" alt="" style="width: 100%;">
      </el-carousel-item>
    </el-carousel>
  </div>

  <div class="task-grid" style="display: flex; flex-wrap: wrap; gap: 20px;">
    <div
        class="card"
        v-for="news in data.newsData"
        :key="news.id"
        @click="showDetail(news.id)"
        style="width: calc(50% - 20px); display: flex; align-items: flex-start; border: 1px solid #eee; padding: 10px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);"
    >
      <!-- 日期部分 -->
      <div
          style="background-color: #009688; color: white; width: 50px; height: 50px; display: flex; flex-direction: column; justify-content: center; align-items: center; border-radius: 3px; margin-right: 10px;"
      >
        <div style="font-size: 18px; font-weight: bold;">01</div>
        <div style="font-size: 12px;">2024-09</div>
      </div>

      <!-- 标题和描述部分 -->
      <div style="flex: 1;">
        <div style="font-weight: bold; font-size: 16px; margin-bottom: 5px;">
          {{ news.title }}
        </div>
        <div
            style="color: #666; font-size: 14px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;"
        >
          {{ news.content }}
        </div>
      </div>
    </div>
  </div>

</div>
</template>

<script setup>

import {reactive} from "vue";
import request from "@/utils/request.js";
import router from "@/router/index.js";

const data = reactive({
  images: [
    new URL('@/assets/imgs/1.jpeg', import.meta.url).href,
    new URL('@/assets/imgs/2.jpeg', import.meta.url).href,
    new URL('@/assets/imgs/3.jpeg', import.meta.url).href,
  ],
  newsData:[], // 新闻数据
  category:'学校要闻',
})

const showDetail = (id) => {
  router.push({ path: '/front/newsDetail', query: { id } });
}

const load = () => {
  request.get('/news/selectAll',{
    params: {
      category: data.category
    }

  }).then(res => {
    if (res.code == '200') {
      data.newsData = res.data || [];
      // console.log('任务数据：', data.newsData); // 打印返回数据
    }
  })
}

load()

</script>

<style scoped>
.main-content {
  margin: 0 auto;
  width: 80%;
  height: 100vh; /* Set the height to 100vh to fill the viewport height */
}

.carousel{
  margin-top: 40px;
  margin-bottom: 40px;
}
.el-carousel__item {
  width: 100%;
  height: 100%;
}
.el-carousel__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


</style>