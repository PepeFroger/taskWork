<template>
  <div class="task-item">
    <div class="task-item-container">
      <div class="task-item__title">{{ task.title }}</div>
      <div class="task-item__description">{{ task.description }}</div>
      <div class="task-item__deadline">{{ task.deadline }}</div>
      <div class="task-item__progressbar">
        <div class="progress-bar" :style="{ width: progressValue + '%' }"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps({
  task: Object,
})

const progressValue = ref(20)
</script>

<style scoped>
.task-item {
  background-color: #2d2d2d;
  border-radius: 15px;
  transition: box-shadow 0.2s;
}
.task-item:hover {
  box-shadow: 0 5px 15px rgba(255, 255, 255, 0.1);
}
.task-item-container {
  display: flex;
  padding: 20px;
  flex-direction: column;
  height: 100%;
  width: 100%;
  text-align: center;
  margin-top: 15px;
}
.task-item__title {
  flex: 1;
}
.task-item__description {
  flex: 2;
}
.task-item__deadline {
  flex: 1;
}
.task-item__progressbar {
  flex: 0 0 20px;
  width: 100%;
	margin-bottom: 10px;
  border-radius: 10px;
	border: 1px solid #404040;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background-color: #4caf50;
  border-radius: 10px;
  text-align: center;
  line-height: 20px;
  color: white;
  transition: width 0.3s ease;
}
</style>
