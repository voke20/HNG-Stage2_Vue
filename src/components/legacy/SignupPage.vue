<template>
  <div>
    <div id="toast" :class="['toast', toastType === 'error' ? 'error' : '', !toastVisible ? 'hidden' : '']">
      <span id="toast-message">{{ toastMessage }}</span>
      <button @click="hideToast">&times;</button>
    </div>

    <header>
      <nav class="navbar">
        <div id="logo">
          <i class="fa fa-ticket" aria-hidden="true"></i>
          <h2>TicketFlow</h2>
        </div>
        <ul id="navigation">
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/login">Login</router-link></li>
          <li><router-link to="/signup" class="active">Sign up</router-link></li>
        </ul>
      </nav>
    </header>

    <main>
      <section class="auth-container">
        <div class="form">
          <h2 id="formTitle">Create Account</h2>
          <p style="text-align: center; color: #666; margin-bottom: 20px;">Start managing tickets today</p>

          <form @submit.prevent="onSubmit">
            <div class="form-group">
              <label>First Name</label>
              <input type="text" v-model="firstName" placeholder="Enter your first name" />
              <p class="error">{{ errors.firstName }}</p>
            </div>

            <div class="form-group">
              <label>Last Name</label>
              <input type="text" v-model="lastName" placeholder="Enter your last name" />
              <p class="error">{{ errors.lastName }}</p>
            </div>

            <div class="form-group">
              <label>Email</label>
              <input type="email" v-model="email" placeholder="Enter your email" />
              <p class="error">{{ errors.email }}</p>
            </div>

            <div class="form-group">
              <label>Password</label>
              <input type="password" v-model="password" placeholder="Enter your password" />
              <p class="error">{{ errors.password }}</p>
            </div>

            <div class="form-group">
              <label>Confirm Password</label>
              <input type="password" v-model="confirmPassword" placeholder="••••••••" />
              <p class="error">{{ errors.confirmPassword }}</p>
            </div>

            <button type="submit" id="submitBtn">Create Account</button>
          </form>

          <p class="toggle-text">
            Already have an account?
            <router-link to="/login"><span id="toggleLink">Login</span></router-link>
          </p>
        </div>
      </section>
    </main>

    <section class="design">
      <div class="circle circle1"></div>
      <div class="circle circle2"></div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'SignupPage',
  data() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      errors: {},
      toastVisible: false,
      toastMessage: '',
      toastType: 'success'
    }
  },
  methods: {
    onSubmit() {
      this.errors = {};
      let isValid = true;
      if (!this.firstName) { this.errors.firstName = 'First name is required'; isValid = false; }
      if (!this.lastName) { this.errors.lastName = 'Last name is required'; isValid = false; }
      if (!this.email) { this.errors.email = 'Email is required'; isValid = false; }
      else if (!/\S+@\S+\.\S+/.test(this.email)) { this.errors.email = 'Invalid email format'; isValid = false; }
      if (!this.password) { this.errors.password = 'Password is required'; isValid = false; }
      else if (this.password.length < 6) { this.errors.password = 'Password must be at least 6 characters'; isValid = false; }
      if (!this.confirmPassword) { this.errors.confirmPassword = 'Please confirm your password'; isValid = false; }
      else if (this.password !== this.confirmPassword) { this.errors.confirmPassword = 'Passwords do not match'; isValid = false; }

      if (!isValid) return;

      let users = JSON.parse(localStorage.getItem('users')) || [];
      const existing = users.find(u => u.email === this.email);
      if (existing) { this.showToast('Email already registered. Try logging in.', 'error'); return; }

      const newUser = { firstName: this.firstName, lastName: this.lastName, email: this.email, password: this.password };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      this.showToast('Account created successfully! Redirecting to login...', 'success');
      setTimeout(() => this.$router.push('/login'), 1200);
    },
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;
      setTimeout(() => (this.toastVisible = false), 3000);
    },
    hideToast() { this.toastVisible = false; }
  }
}
</script>

<style scoped>
/* Scoped styles for SignupPage - shared/global rules live in src/assets/legacy.css */
.form{ position:relative; background-color:#fff; margin:10px auto; padding:2rem; border-radius:10px; box-shadow:0 4px 8px rgba(0,0,0,0.1); max-width:600px; animation:fadeIn 1s ease-in-out; text-align:center }
.form h2{ margin-bottom:1.5rem; color:purple; font-size:2rem }
.form-group{ text-align:left; margin-bottom:1rem; display:flex; flex-direction:column; gap:1rem; padding:1rem }
.form-group input{ width:100%; padding:0.7rem; border:1.5px solid #ccc; border-radius:8px }
button{ width:100%; padding:0.8rem; border:none; border-radius:8px; background:purple; color:#fff }
.toggle-text{ margin-top:1rem }
.design{ position:absolute; inset:0; overflow:hidden; z-index:-1 }
.circle{ position:absolute; border-radius:50%; background:rgba(107,4,107,0.1); z-index:-2 }
.circle1{ width:150px; height:150px; top:80px; left:100px; animation:float 9s ease-in-out infinite }
.circle2{ width:100px; height:100px; top:450px; right:150px; animation:float2 9s ease-in-out infinite }
.toast{ position:fixed; top:20px; right:20px; background:#4CAF50; color:white; padding:15px 25px; border-radius:8px }
.toast.error{ background:#f44336 }
.toast.hidden{ display:none }
.error{ color:red; margin-top:0.5rem }
@keyframes fadeIn{ from{ opacity:0; transform:translateY(20px)} to{ opacity:1; transform:translateY(0)} }
@keyframes float{ 0%,100%{ transform:translateY(0)} 50%{ transform:translateY(90px)} }
@keyframes float2{ 0%,100%{ transform:translateY(0)} 50%{ transform:translateY(-90px)} }
</style>
