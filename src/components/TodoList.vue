<template>
  <v-container>
    <v-card class="mx-auto" max-width="800">
      <v-card-title>
        <v-text-field
          v-model="newTodo.title"
          label="Task Title"
          append-inner-icon="mdi-plus"
          @click:append-inner="addTodo"
          @keyup.enter="addTodo"
        ></v-text-field>
      </v-card-title>
      <v-card-text>
        <v-textarea
          v-model="newTodo.description"
          label="Description (Optional)"
          rows="2"
        ></v-textarea>
      </v-card-text>
      <v-divider></v-divider>
      <v-list>
        <v-list-item v-for="todo in todos" :key="todo.id">
          <v-checkbox
            v-model="todo.isCompleted"
            :label="todo.title"
            @change="toggleComplete(todo)"
          ></v-checkbox>
          <v-list-item-subtitle v-if="todo.description">{{ todo.description }}</v-list-item-subtitle>
          <v-list-item-subtitle>Created: {{ todo.createdAt }}</v-list-item-subtitle>
          <v-spacer></v-spacer>
          <v-btn icon @click="deleteTodo(todo.id)">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </v-list-item>
      </v-list>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const newTodo = ref({ title: '', description: '' });
const todos = ref(store.state.todos);

onMounted(() => {
  store.dispatch('fetchTodos');
});

const addTodo = () => {
  if (newTodo.value.title) {
    store.dispatch('addTodo', { ...newTodo.value });
    newTodo.value = { title: '', description: '' };
  }
};

const toggleComplete = (todo) => {
  store.dispatch('toggleComplete', { ...todo });
};

const deleteTodo = (id) => {
  store.dispatch('deleteTodo', id);
};
</script>