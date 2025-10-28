<template>
  <div>
    <header class="navbar">
      <div class="logo">
        <i class="fa fa-ticket"></i>
        <h2>TicketFlow</h2>
      </div>
      <nav>
        <ul>
          <li><router-link to="/login">Login</router-link></li>
          <li><router-link to="/signup" class="cta">Get Started</router-link></li>
        </ul>
      </nav>
    </header>

    <main class="hero">
      <div class="hero-content">
        <h1>Manage Tickets Seamlessly</h1>
        <p>Track, resolve, and organize tickets efficiently with TicketFlow.</p>
        <div class="buttons">
          <router-link to="/login" class="btn primary">Login</router-link>
          <router-link to="/signup" class="btn secondary">Get Started</router-link>
        </div>
      </div>
      <div class="hero-shape">
        <svg viewBox="0 0 1440 320"><path fill="#6c63ff" fill-opacity="1" d="M0,96L48,128C96,160,192,224,288,229.3C384,235,480,181,576,176C672,171,768,213,864,208C960,203,1056,149,1152,122.7C1248,96,1344,96,1392,96L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path></svg>
      </div>
    </main>

    <footer>
      <p>© 2025 TicketFlow. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default { name: 'TestingPage' }
</script>

<style scoped>
/* TestingPage scoped rules; global styles live in src/assets/legacy.css */
.hero{ position:relative; text-align:center; padding:100px 20px; background:#f4f4f4 }
.hero-content h1{ font-size:3rem; color:#333 }
.buttons .btn{ padding:10px 25px; margin:10px; border-radius:25px; text-decoration:none; font-weight:600 }
.btn.primary{ background:#6c63ff; color:#fff }
.btn.secondary{ background:transparent; border:2px solid #6c63ff; color:#6c63ff }
.btn:hover{ transform:scale(1.05) }
.hero-shape{ position:absolute; top:0; left:0; width:100%; z-index:-1 }
footer{ text-align:center; padding:20px; background:#6c63ff; color:white }
</style>
