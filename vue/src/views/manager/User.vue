<template>
  <div>

    <div class="card" style="margin-bottom: 5px">
      <el-input v-model="data.username" prefix-icon="Search" style="width: 240px; margin-right: 10px" placeholder="请输入用户名查询"></el-input>
      <el-button type="info" plain @click="load">查询</el-button>
      <el-button type="warning" plain style="margin-left: 10px" @click="reset">重置</el-button>
    </div>

    <div class="card" style="margin-bottom: 5px">
      <el-button type="primary" plain @click="handleAdd">新增</el-button>
      <el-button type="danger" plain @click="delBatch">批量删除</el-button>
    </div>

    <div class="card" style="margin-bottom: 5px">
      <el-table stripe :data="data.tableData" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55px" />
        <el-table-column prop="username" label="账号" />
        <el-table-column prop="avatar" label="头像">
          <template v-slot="scope">
            <el-image style="width: 40px; height: 40px; border-radius: 50%" v-if="scope.row.avatar" :src="scope.row.avatar" :preview-src-list="[scope.row.avatar]" preview-teleported></el-image>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="role" label="角色" />
        <el-table-column prop="phone" label="电话" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column label="操作" width="100" fixed="right">
          <template v-slot="scope">
            <el-button type="primary" circle :icon="Edit" @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" circle :icon="Delete" @click="del(scope.row.id)"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
<!--    分页-->
    <div class="card" v-if="data.total">
      <el-pagination @current-change="load" background layout="prev, pager, next" :page-size="data.pageSize" v-model:current-page="data.pageNum" :total="data.total"
      />
    </div>

<!--    新增弹窗-->
    <el-dialog title="用户信息" v-model="data.dialogVisible" width="40%" destroy-on-close>
      <el-form ref="form" :model="data.form" label-width="70px">

        <el-form-item prop="username" label="用户名">
          <el-input v-model="data.form.username" placeholder="请输入用户名"></el-input>
        </el-form-item>

        <el-form-item prop="password" label="密码">
          <el-input v-model="data.form.password"  placeholder="请输入密码" show-password></el-input>
        </el-form-item>

        <el-form-item prop="avatar" label="头像">
          <el-upload
              :action="baseUrl+'/files/upload'"
              :on-success="handleFileUpload"
              list-type="picture"
          >
            <el-button type="primary">点击上传</el-button>
          </el-upload>
        </el-form-item>

        <el-form-item prop="name" label="昵称">
          <el-input v-model="data.form.name" placeholder="请输入昵称"></el-input>
        </el-form-item>

        <el-form-item prop="gender" label="性别">
          <el-input v-model="data.form.gender" placeholder="请输入性别"></el-input>
        </el-form-item>

        <el-form-item prop="age" label="年龄">
          <el-input v-model="data.form.age" placeholder="请输入年龄"></el-input>
        </el-form-item>

        <el-form-item prop="direction" label="标注方向">
          <el-input v-model="data.form.direction" placeholder="请输入标注方向"></el-input>
        </el-form-item>

        <el-form-item prop="phone" label="电话">
          <el-input v-model="data.form.phone" placeholder="请输入电话"></el-input>
        </el-form-item>

        <el-form-item prop="email" label="邮箱">
          <el-input v-model="data.form.email" placeholder="请输入邮箱"></el-input>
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
import {reactive} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import request from "@/utils/request";
import {Delete, Edit} from "@element-plus/icons-vue";

const baseUrl = import.meta.env.VITE_BASE_URL

const data = reactive({
  dialogVisible: false,
  form: {},
  tableData: [],
  pageNum: 1,
  pageSize: 10,
  total: 0,
  username: null,
  ids: [],
})

const load = () => {
  request.get('/user/selectPage', {
    params: {
      pageNum: data.pageNum,
      pageSize: data.pageSize,
      username: data.username
    }
  }).then(res => {
    if (res.code == '200') {
      data.tableData = res.data?.list || [];
      data.total = res.data?.total;
    }
  })
}

// 新增用户对话框
const handleAdd = () => {
  data.form = {};
  data.dialogVisible = true;
}

// 编辑用户对话框
const handleEdit = (row) => {
  data.form = JSON.parse(JSON.stringify(row));
  data.dialogVisible = true;
}

// 新增用户
const add = () => {
  request.post('/user/add', data.form).then(res => {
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
  request.put('/user/update', data.form).then(res => {
    if (res.code === '200') {
      ElMessage.success('操作成功')
      data.dialogVisible = false
      load()
    } else {
      ElMessage.error(res.msg)
    }
  })
}

// 删除用户
const del = (id) => {
  ElMessageBox.confirm('删除后数据无法恢复，您确定删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete( '/user/delete/' + id).then(res => {
      if (res.code === '200') {
        ElMessage.success("删除成功")
        load()
      } else {
        ElMessage.error(res.msg)
      }
    })
  }).catch(err => {
    console.error(err)
  })
}

// 批量删除的选中id
const handleSelectionChange = (rows) => {
  data.ids = rows.map(v => v.id);
}
const delBatch = () => {
  if (!data.ids.length) {
    ElMessage.warning("请选择数据");
    return;
  }
  ElMessageBox.confirm('删除后数据无法恢复，您确定删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete("/user/delete/batch", { data: data.ids }).then(res => {
      if (res.code === '200') {
        ElMessage.success("操作成功");
        load();
      } else {
        ElMessage.error(res.msg);
      }
    });
  }).catch(err => {
    console.error(err);
  });
}


// 对用户进行操作   增加 或者 删除
const save = () => {
  data.form.id ? update() : add()
}

const reset = () => {
  data.username = null
  load()
}

// 上传头像
const handleFileUpload = (res) => {
  data.form.avatar = res.data
}

load()
</script>


<style scoped>

</style>