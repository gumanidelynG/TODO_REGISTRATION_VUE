<!-- <template>
<div class = "card shadow-md mt-5">
<h1 class ="text text-primary"> User List</h1>
<div v-if = "loading">
    Loading users........
</div>
<div v-else-if = "error">
    {{ error }}
</div>
<div v-else>
    <li v-for = "user in users" :key="user.id">
        {{ user.name }}
    </li>

</div>
</div>
</template> -->





<!-- <template>
    <div class = "d-flex justify-content-center align-items-center vh-100">
        <div class = "card shadow-lg p-4" style="width: 28rem;">
            <h1 class ="mb-4 text-primary text-center"> Users Search</h1>
             <form  @submit.prevent="handleSubmit">
             <label for = "user_id" class = "form-label">USER ID</label>
             <input
             class = "form-control"
             v-model = "users.id"
             id="userId"
             placeholder="Enter your Id Number"
             type="number"
             required
             />
                <button class="btn btn-success mt-4">Fetch User</button>
             </form>
             <div v-if = "loading">Loading........</div>
             <p v-if = "users" class="error">{{ error }}</p>

             <div v-if = "users" class="alert alert-success mt-4">


             </div>
        </div>
    </div>
</template>

<script setup>
const userId = ref("")
const user = ref(null)
const loading = ref(false)
const error = ref (null)

async function handleSubmit() {
    loading.value = true
    error.value = null
    user.value = null

    try{
        const result = await fetch(`https://jsonplaceholder.typicode.com/users/${userId.value}`)
        if(!result.ok){
            throw new error(alert ("user not found"))
        }
    }
    
}


</script> -->

<!-- <script setup>
//3 reactive variables
import { onMounted, ref } from "vue"

//hold the list of users
const users = ref([])
//true id the data is loading
const loading = ref(true)
//holds our error message
const error = ref(null)

onMounted(async()=>{
    //fetch get data from the api
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
    
    if(!response.ok){
        throw new Error('Failed to fetch users')
    }
    users.value = await response.json()

}catch (err){
    error.value = err.message
}finally{
    loading.value = false
}

})

</script> -->


 <template>
  <div class="d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-lg p-4" style="width: 28rem;">
      <h1 class="mb-4 text-primary text-center">Users Search</h1>

      <!-- Form -->
      <form @submit.prevent="handleSubmit">
        <label for="user_id" class="form-label">USER ID</label>
        <input
          class="form-control"
          v-model="userId"
          id="userId"
          placeholder="Enter your Id Number"
          type="number"
          required
        />
        <button class="btn btn-success mt-4">Fetch User</button>
      </form>

      <!-- Loading -->
      <div v-if="loading" class="mt-3">Loading...</div>

      <!-- Error -->
      <p v-if="error" class="text-danger mt-3">{{ error }}</p>

      <!-- Success -->
      <div v-if="user" class="alert alert-success mt-4">
        <h5>{{ user.name }}</h5>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Phone:</strong> {{ user.phone }}</p>
        <p><strong>Company:</strong> {{ user.company.name }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const userId = ref("")
const user = ref(null)
const loading = ref(false)
const error = ref(null)

async function handleSubmit() {
  loading.value = true
  error.value = null
  user.value = null

  try {
    const result = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId.value}`
    )

    if (!result.ok) {
      throw new Error("User not found")
    }

    const data = await result.json()
    user.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>
