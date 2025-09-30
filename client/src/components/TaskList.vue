<template>
  <div class="task-list">
    <TaskItem v-for="task in tasks" :task="task" />
  </div>
</template>

<script setup>
import TaskItem from './TaskItem.vue'
defineProps({
  tasks: Object,
})
</script>

<style scoped>
.task-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  grid-auto-rows: 300px;
  gap: 60px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
</style>
