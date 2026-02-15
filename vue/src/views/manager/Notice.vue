<template>
  <div>

    <div class="card" style="margin-bottom: 5px">
      <el-input placeholder="请输入标题查询" prefix-icon="Search" style="width: 200px" v-model="data.title"></el-input>
      <el-button type="info" plain style="margin-left: 10px" @click="load">查询</el-button>
      <el-button type="warning" plain style="margin-left: 10px" @click="reset">重置</el-button>
    </div>

    <div class="card" style="margin-bottom: 5px">
      <el-button type="primary" plain @click="handleAdd">新增</el-button>
      <el-button type="danger" plain @click="delBatch">批量删除</el-button>
    </div>

    <div class="card" style="margin-bottom: 5px">
      <el-table stripe :data="data.tableData"  @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="序号" width="80" />
        <el-table-column prop="title" label="标题" show-overflow-tooltip />
        <el-table-column prop="content" label="内容" show-overflow-tooltip />
        <el-table-column prop="time" label="创建时间" />
        <el-table-column prop="user" label="创建人" />
        <el-table-column label="操作" width="180">
          <template v-slot="scope">
            <el-button plain type="primary" @click="handleEdit(scope.row)" size="mini">编辑</el-button>
            <el-button plain type="danger" size="mini" @click=del(scope.row.id)>删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!--    分页-->
    <div class="card" v-if="data.total">
      <el-pagination @current-change="load" background layout="prev, pager, next" :page-size="data.pageSize" v-model:current-page="data.pageNum" :total="data.total"
      />
    </div>

    <el-dialog title="公告信息" v-model="data.dialogVisible" width="40%" destroy-on-close>
      <el-form label-width="100px" style="padding-right: 50px" :model="data.form" :rules="data.rules" ref="formRef">
        <el-form-item prop="title" label="公告标题">
          <el-input v-model="data.form.title" autocomplete="off" placeholder="请输入公告标题"></el-input>
        </el-form-item>
        <el-form-item prop="content" label="公告内容">
          <el-input type="textarea" :rows="5" v-model="data.form.content" autocomplete="off"
                    placeholder="请输入公告内容"></el-input>
        </el-form-item>
      </el-form>

      <template #footer>
         <span class="dialog-footer">
          <el-button @click="data.dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="save">确定</el-button>
        </span>
      </template>
    </el-dialog>

  </div>
</template>


<script setup>
import {reactive, ref} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import request from "@/utils/request";
import {Delete, Edit} from "@element-plus/icons-vue";

const data = reactive({
  user: JSON.parse(localStorage.getItem('xm-user')) || {},
  dialogVisible: false,
  tableData: [],  // 所有的数据
  pageNum: 1,   // 当前的页码
  pageSize: 10,  // 每页显示的个数
  total: 0,
  title: null,
  form: {},
  rules: {
    title: [
      {required: true, message: '请输入标题', trigger: 'blur'},
    ],
    content: [
      {required: true, message: '请输入内容', trigger: 'blur'},
    ]
  },
  ids: []
})

const handleAdd = () => {   // 新增数据
  data.form = {}  // 新增数据的时候清空数据
  data.dialogVisible = true   // 打开弹窗
}

const handleEdit = (row) => {   // 编辑数据
  data.form = JSON.parse(JSON.stringify(row))  // 给form对象赋值  注意要深拷贝数据
  data.dialogVisible = true   // 打开弹窗
}

const formRef = ref()

const save = () => {
  data.form.id ? update() : add()
}

// 新增公告
const add = () => {
  request.post('/notice/add', data.form).then(res => {
    if (res.code === '200') {
      ElMessage.success('操作成功')
      data.dialogVisible = false
      load()
    } else {
      ElMessage.error(res.msg)
    }
  })
}

const update = () => {
  request.put('/notice/update', data.form).then(res => {
    if (res.code === '200') {
      ElMessage.success('操作成功')
      data.dialogVisible = false
      load()
    } else {
      ElMessage.error(res.msg)
    }
  })
}

const del = (id) => {   // 单个删除
  ElMessageBox.confirm('您确定删除吗？', '确认删除', {type: "warning"}).then(res => {
    request.delete('/notice/delete/' + id).then(res => {
      if (res.code === '200') {   // 表示操作成功
        ElMessage.success('操作成功')
        load()
      } else {
        ElMessage.error(res.msg)  // 弹出错误的信息
      }
    })
  }).catch(err => {
    console.error(err)
  })
}

const handleSelectionChange = (rows) => {   // 当前选中的所有的行数据
  data.ids = rows.map(v => v.id)   //  [1,2]
}

const delBatch = () => {   // 批量删除
  if (!data.ids.length) {
    ElMessage.warning('请选择数据')
    return;
  }
  ElMessageBox.confirm('删除后数据无法恢复，您确定删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete("/notice/delete/batch", { data: data.ids }).then(res => {
      if (res.code === '200') {
        ElMessage.success("批量删除成功");
        load();
      } else {
        ElMessage.error(res.msg);
      }
    });
  }).catch(err => {
    console.error(err);
  });
}

const load = () => {
  request.get('/notice/selectPage', {
    params: {
      pageNum: data.pageNum,
      pageSize: data.pageSize,
      title: data.title
    }
  }).then(res => {
    if (res.code == '200') {
      data.tableData = res.data?.list || [];
      data.total = res.data?.total;
    }
  })
}

const reset = () => {
  data.title = null
  load()
}

load()
</script>

<style scoped>

</style>
