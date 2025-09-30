<template>
  <div class="tasks-conteiner">
    <div class="task-list__conteiner">
      <TaskList :tasks="tasks" />
    </div>
    <div class="modal">
      <button class="btn-openModal" @click="openModal"><span class="plus">+</span></button>
      <TaskAddModal v-model:isOpen="isOpenModal" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TaskList from '@/components/TaskList.vue'
import TaskAddModal from '@/components/TaskAddModal.vue'

const tasks = [
  { id: 1, title: 'TITLE 1', description: 'Описание такска', deadline: '12.12.2002' },
  { id: 2, title: 'TITLE 2', description: 'Описание такска', deadline: '12.12.2002' },
  { id: 3, title: 'TITLE 3', description: 'Описание такска', deadline: '12.12.2002' },
  { id: 4, title: 'TITLE 4', description: 'Описание такска', deadline: '12.12.2002' },
  { id: 5, title: 'TITLE 4', description: 'Описание такска', deadline: '12.12.2002' },
  { id: 6, title: 'TITLE 4', description: 'Описание такска', deadline: '12.12.2002' },
  { id: 7, title: 'TITLE 4', description: 'Описание такска', deadline: '12.12.2002' },
]

const isOpenModal = ref(false)

const openModal = () => {
  isOpenModal.value = true
}
</script>

<style scoped>
.tasks-conteiner {
  display: flex;
  flex-direction: column;
}
.task-list__conteiner {
  flex: 1;
  padding: 7% 0 0;
  display: flex;
  width: 100%;
  height: 100%;
}
.modal {
  display: flex;
  justify-content: end;
  margin-bottom: 5%;
}

.btn-openModal {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 5%;
  height: 75px;
  width: 75px;
  border-radius: 100%;
  border: none;
  background-color: #404040;
  cursor: pointer;
  transition:
    background-color 0.3s,
    box-shadow 0.3s;
}

.btn-openModal:hover {
  background-color: #999999;
  box-shadow: 0 5px 15px rgba(255, 255, 255, 0.2);
}
.plus {
  font-family: 'Inter', sans-serif;
  color: #000;
  font-size: 60px;
  line-height: 1;
  margin: 0;
  padding: 0;
  transform: translate(1px, -5px);
}
</style>
