import { createStore } from 'vuex';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080'; // Update to your backend URL later

export default createStore({
  state: {
    todos: []
  },
  mutations: {
    SET_TODOS(state, todos) {
      state.todos = todos;
    },
    ADD_TODO(state, todo) {
      state.todos.push(todo);
    },
    UPDATE_TODO(state, updatedTodo) {
      const index = state.todos.findIndex(t => t.id === updatedTodo.id);
      if (index !== -1) state.todos.splice(index, 1, updatedTodo);
    },
    DELETE_TODO(state, id) {
      state.todos = state.todos.filter(t => t.id !== id);
    }
  },
  actions: {
    async fetchTodos({ commit }) {
      const response = await axios.get(API_BASE_URL);
      commit('SET_TODOS', response.data);
    },
    async addTodo({ commit }, todo) {
      const response = await axios.post(API_BASE_URL, todo);
      commit('ADD_TODO', response.data);
    },
    async toggleComplete({ commit }, todo) {
      todo.isCompleted = !todo.isCompleted;
      const response = await axios.put(`${API_BASE_URL}/${todo.id}`, todo);
      commit('UPDATE_TODO', response.data);
    },
    async deleteTodo({ commit }, id) {
      await axios.delete(`${API_BASE_URL}/${id}`);
      commit('DELETE_TODO', id);
    }
  }
});

