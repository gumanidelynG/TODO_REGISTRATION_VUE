<script setup>
import { ref } from "vue";

const todoId = ref("");
const todo = ref(null);
const loading = ref(false);
const error = ref(null);

async function handleSubmit() {
  loading.value = true;
  error.value = null;
  todo.value = null;

  if (!todoId.value) {
    error.value = "Todo ID is required";
    loading.value = false;
    return;
  }

  try {
    const result = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${todoId.value}`
    );
    if (!result.ok) throw new Error("Todo not found");
    const data = await result.json();
    todo.value = data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="d-flex justify-content-center">
    <div class="card shadow-lg p-4" style="width: 28rem;">
      <h3 class="mb-4 text-primary text-center">ToDo Search</h3>

      <form @submit.prevent="handleSubmit">
        <label for="todoId" class="form-label">Todo ID</label>
        <input
          v-model="todoId"
          id="todoId"
          placeholder="Enter Todo ID (1–200)"
          type="number"
          class="form-control"
        />
        <button class="btn btn-success w-100 mt-3" :disabled="loading">
          {{ loading ? "Searching..." : "Fetch Todo" }}
        </button>
      </form>

      <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>

      <div v-if="todo" class="alert alert-success mt-3">
        <h5><strong>Title:</strong> {{ todo.title }}</h5>
        <p><strong>Status:</strong> 
          <span :class="todo.completed ? 'text-success' : 'text-warning'">
            {{ todo.completed ? "Completed ✅" : "Pending ⏳" }}
          </span>
        </p>
      </div>
    </div>
  </div>
</template>
