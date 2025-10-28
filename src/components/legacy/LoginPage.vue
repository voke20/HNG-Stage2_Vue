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
          <li><router-link to="/login" class="active">Login</router-link></li>
          <li><router-link to="/signup">Sign up</router-link></li>
        </ul>
      </nav>
    </header>

    <main>
      <section class="auth-container">
        <div class="form">
          <h2 id="formTitle">Welcome Back 👋</h2>
          <p style="text-align: center; color: #666; margin-bottom: 20px;">Sign in to manage your tickets</p>

          <form @submit.prevent="onSubmit">
            <div class="form-group">
              <label>Email</label>
              <input type="email" v-model="email" placeholder="hello@mail.com" />
              <p class="error">{{ errors.email }}</p>
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" v-model="password" placeholder="••••••••" />
              <p class="error">{{ errors.password }}</p>
            </div>
            <button type="submit" id="submitBtn">Login</button>
          </form>

          <p class="toggle-text">
            Don't have an account?
            <router-link to="/signup"><span id="toggleLink">Sign Up</span></router-link>
          </p>
        </div>
      </section>
    </main>

    <section>
      <div class="circle circle1"></div>
      <div class="circle circle2"></div>

      <svg class="wave" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="#d1bbea" fill-opacity="1"
          d="M0,160L80,170.7C160,181,320,203,480,186.7C640,171,800,117,960,128C1120,139,1280,213,1360,250.7L1440,288L1440,320L0,320Z">
        </path>
      </svg>
    </section>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: '',
      errors: { email: '', password: '' },
      toastVisible: false,
      toastMessage: '',
      toastType: 'success'
    }
  },
  methods: {
    onSubmit() {
      this.errors.email = '';
      this.errors.password = '';

      let isValid = true;
      if (!this.email) {
        this.errors.email = 'Email is required';
        isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(this.email)) {
        this.errors.email = 'Invalid email format';
        isValid = false;
      }

      if (!this.password) {
        this.errors.password = 'Password is required';
        isValid = false;
      }

      if (!isValid) return;

      // Demo credentials
      if (this.email === 'demo@ticketflow.com' && this.password === 'demo123') {
        const session = { email: this.email, name: 'Demo User', token: 'demo-token-' + Date.now() };
        localStorage.setItem('ticketapp_session', JSON.stringify(session));
        this.showToast('Login successful! Redirecting...', 'success');
        setTimeout(() => this.$router.push('/dashboard'), 800);
        return;
      }

      const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
      const foundUser = storedUsers.find(u => u.email === this.email && u.password === this.password);
      if (foundUser) {
        const session = { email: foundUser.email, name: foundUser.firstName + ' ' + foundUser.lastName, token: 'token-' + Date.now() };
        localStorage.setItem('ticketapp_session', JSON.stringify(session));
        this.showToast('Login successful! Redirecting...', 'success');
        setTimeout(() => this.$router.push('/dashboard'), 800);
      } else {
        this.showToast('Invalid email or password', 'error');
      }
    },
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;
      setTimeout(() => (this.toastVisible = false), 3000);
    },
    hideToast() {
      this.toastVisible = false;
    }
  }
}
</script>

<style scoped>
/* Scoped styles for LoginPage only - shared/global rules live in src/assets/legacy.css */
.form{ position:relative; background:#fff; margin:10px auto; padding:2rem; border-radius:10px; box-shadow:0 4px 8px rgba(0,0,0,0.1); max-width:600px; animation:fadeIn 1s ease-in-out; text-align:center }
.form h2{ margin-bottom:1.5rem; color:purple; font-size:2rem }
.form-group{ text-align:left; margin-bottom:1rem; position:relative; display:flex; flex-direction:column; gap:1rem; padding:1rem }
.form-group label{ font-weight:600 }
.form-group input{ width:100%; padding:0.7rem; border:1.5px solid #ccc; border-radius:8px }
.form-group input:focus{ border-color:purple; outline:none }
button{ width:100%; padding:0.8rem; border:none; border-radius:8px; background:purple; color:#fff; font-size:1rem; font-weight:600; cursor:pointer }
button:hover{ background:transparent; border:2px solid purple; color:purple }
.toggle-text{ margin-top:1rem }
.circle{ position:absolute; border-radius:50%; background:rgba(107,4,107,0.1); z-index:-2 }
.circle1{ width:150px; height:150px; top:80px; left:100px; animation:float 9s ease-in-out infinite }
.circle2{ width:100px; height:100px; top:450px; right:150px; animation:float2 9s ease-in-out infinite }
.wave{ position:absolute; bottom:-50px; left:0; width:100%; z-index:-1 }
.error{ color:red; margin-top:0.5rem; font-size:0.9rem }
@keyframes fadeIn{ from{ opacity:0; transform:translateY(20px)} to{ opacity:1; transform:translateY(0)} }
@keyframes float{ 0%,100%{ transform:translateY(0)} 50%{ transform:translateY(90px)} }
@keyframes float2{ 0%,100%{ transform:translateY(0)} 50%{ transform:translateY(-90px)} }
</style>
