<!-- <script setup>
import { ref } from "vue";

const name = ref("");
const email = ref("");
const password = ref("");
const errors = ref({});

function validateForm() {
  errors.value = {};

  if (!name.value.trim()) errors.value.name = "Name is required";
  if (!email.value.trim()) errors.value.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))
    errors.value.email = "Invalid email address";

  if (!password.value.trim()) errors.value.password = "Password is required";
  else if (password.value.length < 6)
    errors.value.password = "Password must be at least 6 characters";

  return Object.keys(errors.value).length === 0;
}

function handleRegister() {
  if (validateForm()) {
    alert(`Registered: ${name.value} (${email.value})`);
    name.value = "";
    email.value = "";
    password.value = "";
  }
}
</script>

<template>
  <div class="d-flex justify-content-center">
    <div class="card shadow-lg p-4" style="width: 28rem;">
      <h3 class="text-center text-success mb-4">Register</h3>
      <form @submit.prevent="handleRegister">
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input v-model="name" type="text" class="form-control" />
          <small class="text-danger" v-if="errors.name">{{ errors.name }}</small>
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" />
          <small class="text-danger" v-if="errors.email">{{ errors.email }}</small>
        </div>

        <div class="mb-3">
          <label class="form-label">Password</label>
          <input v-model="password" type="password" class="form-control" />
          <small class="text-danger" v-if="errors.password">{{ errors.password }}</small>
        </div>

        <button class="btn btn-success w-100">Register</button>
      </form>
    </div>
  </div>
</template> -->
<template>
  <div class="d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-lg p-4" style="width: 28rem;">
      <h2 class="mb-4 text-primary text-center">User Registration</h2>

      <form @submit.prevent="handleSubmit" novalidate>
        <!-- Name -->
        <div class="mb-3">
          <label for="name" class="form-label">Full Name</label>
          <input
            type="text"
            id="name"
            class="form-control"
            v-model="formData.name"
            placeholder="Enter your name"
          />
          <small v-if="errors.name" class="text-danger">{{ errors.name }}</small>
        </div>

        <!-- Email -->
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input
            type="text"
            id="email"
            class="form-control"
            v-model="formData.email"
            placeholder="Enter your email"
          />
          <small v-if="errors.email" class="text-danger">{{ errors.email }}</small>
        </div>

        <!-- Gender -->
        <div class="mb-3">
          <label class="form-label">Gender</label>
          <select v-model="formData.gender" class="form-select">
            <option disabled value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <small v-if="errors.gender" class="text-danger">{{ errors.gender }}</small>
        </div>

        <!-- Checkbox -->
        <div class="form-check mb-3">
          <input
            class="form-check-input"
            type="checkbox"
            id="terms"
            v-model="formData.agree"
          />
          <label class="form-check-label" for="terms">
            I agree to the terms
          </label>
          <br />
          <small v-if="errors.agree" class="text-danger">{{ errors.agree }}</small>
        </div>

        <button type="submit" class="btn btn-primary w-100">Register</button>
      </form>

      <!-- Success Message -->
      <div v-if="submitted" class="alert alert-success mt-4">
        <h5>Form Submitted!</h5>
        <p><strong>Name: </strong>{{ formData.name }}</p>
        <p><strong>Email: </strong>{{ formData.email }}</p>
        <p><strong>Gender: </strong>{{ formData.gender }}</p>
        <p><strong>Agree: </strong>{{ formData.agree ? "Yes" : "No" }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";

const formData = reactive({
  name: "",
  email: "",
  gender: "",
  agree: false,
});

const errors = reactive({});
const submitted = ref(false);

function validateForm() {
  errors.name = !formData.name.trim() ? "Name is required" : "";
  errors.email = !formData.email.trim()
    ? "Email is required"
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ? "Invalid email format"
    : "";
  errors.gender = !formData.gender ? "Gender is required" : "";
  errors.agree = !formData.agree ? "You must agree to the terms" : "";

  return !errors.name && !errors.email && !errors.gender && !errors.agree;
}

function handleSubmit() {
  submitted.value = false;

  if (validateForm()) {
    submitted.value = true;
  }
}
</script>
