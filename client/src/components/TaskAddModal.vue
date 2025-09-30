<template>
  <div v-if="isOpen" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <form class="modal-form">
        <input class="input input__title" type="text" placeholder="Title" />
        <textarea class="input input__description" type="text" placeholder="Description" />
        <div class="date">
          <label class="date-label" for="date">Date<span style="color: #FF3B30;">*</span></label>
          <input class="input input__date" id="date" type="date" />
        </div>
      </form>
      <div class="btn-container">
        <button class="btn btn-add">Добавить</button>
        <button @click="closeModal" class="btn btn-cansle">Отмена</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['update:isOpen'])

const closeModal = () => {
  emit('update:isOpen', false)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #2d2d2d;
  border-radius: 8px;
  padding: 0;
  min-width: 400px;
  max-width: 90vw;
  min-height: 400px;
  max-height: 90vh;
  overflow: auto;
  box-shadow: 0 4px 6px rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
}

.modal-form {
  flex: 9;
  display: flex;
  gap: 30px;
  flex-direction: column;
  padding: 1em;
  width: 100%;
}

.input {
  border: none;
  border-radius: 10px;
  background-color: #404040;
  font-family: 'Inter', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  color: #cccccc;
  text-align: start;
  padding-left: 10px;
}

.input__title {
  flex: 1;
  height: 50px;
}
.input__description {
  flex: 2;
  padding-top: 10px;
  height: 120px;
  resize: vertical;
}
.date{
	display: flex;
	flex-direction: column;
	height: 65px;

}
.input__date {
  flex: 1;
  height: 50px;
}
.btn-container {
  padding: 15px;
  flex: 1;
  display: flex;
  justify-content: space-around;
}

.btn {
  width: 125px;
  height: 40px;
  border: none;
  border-radius: 10px;
  background-color: #404040;
  font-family: 'Inter', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  color: #cccccc;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: #555;
}

</style>
