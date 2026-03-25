<template >
    <div class="container my-5">
        <h2>แสดงข้อมูลพนักงานทั้งหมด</h2>

<table class="table table-hover">
<thead class="table table-primary table-hover">
    <tr>
      <th>รหัส</th>
      <th>ชื่อ</th>
      <th>สาขา</th>
      <th>เงินเดือน</th>
      <th>สถานะ</th>
      <th>วันที่ทำรายการ</th>
    </tr>
  </thead>

  <tbody>
    <tr v-for="item in emp" :key="item.emp_id">
      <td>{{item.emp_id}}</td>
      <td>{{item.full_name}}</td>
      <td>{{item.department}}</td>
      <td>{{item.salary}}</td>
      <td>
         <span v-if="item.active==1">ปกติ</span>
         <span v-else>ลาออก</span>
      </td>

      <td>{{item.created_at}}</td>

    </tr>
  </tbody>
</table>



    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const emp = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('http://localhost/project-vue-68710084/php_api/Show_employees.php')
    emp.value = await res.json()
    //products.value = data.products
  } catch (err) {
    error.value = 'โหลดข้อมูลไม่สำเร็จ'
  } finally {
    loading.value = false
  }
})
</script>