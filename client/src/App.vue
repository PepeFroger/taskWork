<!--TODO сделать кароточки с заданиями а так же кнопку создания после настроить адаптивность этих карточек-->


<script setup>
	import Header from './components/Header.vue';
</script>

<template>
  <div class="app">
    <div class="app-container">
      <Header/>
			<RouterView/>
    </div>
  </div>
</template>


<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
a{
  color:#cccccc;
  text-decoration: none;
}

body {
  background-color: #0a0a0a;
  color: #cccccc;
  font-family: 'Inter', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
}
.app {
  display: flex;
  justify-content: center;
}

.app-container {
  background: #1a1a1a;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 90%;
  margin-top: 2%;
  margin-bottom: 2%;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(255, 255, 255, 0.15);
  overflow: hidden;
}


</style>
