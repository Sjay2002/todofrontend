<template>
  <v-app>
    <v-app-bar app>
      <v-toolbar-title>Todo App</v-toolbar-title>
    </v-app-bar>
    <v-main>
      <TodoList />
    </v-main>
  </v-app>
</template>

<script setup>
import TodoList from './components/TodoList.vue';
</script>