<script setup lang="ts">
defineProps<{ msg: string }>();
const inputValue = ref("");
</script>

<template>
  <div>
    {{ msg }}
  </div>
  <el-button type="primary">按钮</el-button>
  <el-input v-model="inputValue" placeholder="请输入内容" />
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
