<!--TODO сделать адаптивность для HEADER-->

<template>
  <div class="header">
    <div class="header-logo" @click="router.push('/')">LOGO</div>
    <div class="header-nav">
      <div class="header-nav__tasks header-item" @click="router.push('/')">Task</div>
      <div class="header-nav__analitic header-item" @click="router.push('/analitic')">Analitic</div>
      <div class="header-nav__friend header-item" @click="router.push('/friends')">Friend</div>
    </div>
    <div class="header-user">
      <button class="header-user__btn" @click="router.push('/profile')">User</button>
    </div>
  </div>
</template>

<script setup>
import router from '@/router'
</script>

<style scoped>
.header {
  display: flex;
  background-color: #2d2d2d;
  height: 75px;
  width: 100%;
  align-items: center;
  gap: 5%;
  justify-content: center;
}

.header-logo {
  min-width: 10%;
  text-align: center;
  cursor: pointer;
}
.header-nav {
  max-width: 50%;
  height: 100%;
  display: flex;
  flex: 1;
  font-size: 20px;
  justify-content: space-around;
}

.header-user {
  height: 100%;
  width: 10%;
  margin-left: auto;
  display: flex;
  justify-content: center;
}
.header-user__btn {
  border: 0;
  width: 75px;
  background-color: transparent;
  color: #cccccc;
  cursor: pointer;
}

.header-item {
  width: 100%;
  height: 100%;
  align-content: center;
  text-align: center;
  padding: 0 20px;
  border-right: 1px solid #555;
  transition: 0.2s;
  cursor: pointer;
}
.header-item:hover {
  background-color: #555;
  box-shadow: 0 10px 30px rgba(255, 255, 255, 0.1);
}

.header-nav__tasks {
  border-left: 1px solid #555;
}

.header-nav__friend {
  border-right: 1px solid #555;
}
</style>
