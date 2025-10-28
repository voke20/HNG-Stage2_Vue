<template>
  <div>
    <nav class="navbar">
      <div id="logo">
        <i class="fa fa-ticket" aria-hidden="true"></i>
        <h2>TicketFlow</h2>
      </div>
      <ul id="navigation">
        <li><router-link to="/dashboard" class="active">Dashboard</router-link></li>
        <li><router-link to="/tickets">Tickets</router-link></li>
        <li><a href="#" @click.prevent="logout" id="logoutBtn">Logout</a></li>
      </ul>
    </nav>

    <main class="dashboard-container">
      <section class="welcome">
        <h1>👋 Welcome Back!</h1>
        <p>Here’s an overview of your ticket activities.</p>
      </section>

      <section class="stats">
        <div class="stat-card open">
          <i class="fa fa-folder-open"></i>
          <h3>Open Tickets</h3>
          <p>{{ openCount }}</p>
        </div>
        <div class="stat-card progress">
          <i class="fa fa-spinner"></i>
          <h3>In Progress</h3>
          <p>{{ progressCount }}</p>
        </div>
        <div class="stat-card closed">
          <i class="fa fa-check-circle"></i>
          <h3>Closed</h3>
          <p>{{ closedCount }}</p>
        </div>
      </section>

      <section class="recent-tickets">
        <h2>Recent Tickets</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in recentTickets" :key="t.id">
              <td>#{{ t.id }}</td>
              <td>{{ t.title }}</td>
              <td><span :class="['status', statusClass(t.status)]">{{ t.status }}</span></td>
              <td>{{ t.date || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <button class="create-ticket" @click.prevent="goToTickets">+ Create New Ticket</button>
    </main>

    <footer>
      <p>© 2025 TicketFlow | All Rights Reserved</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'DashboardPage',
  data() {
    return {
      tickets: []
    }
  },
  computed: {
    openCount() { return this.tickets.filter(t => t.status.toLowerCase() === 'open').length },
    progressCount() { return this.tickets.filter(t => t.status.toLowerCase() === 'in progress').length },
    closedCount() { return this.tickets.filter(t => t.status.toLowerCase() === 'closed').length },
    recentTickets() { return this.tickets.slice(-3).reverse() }
  },
  methods: {
    statusClass(s) { return s.toLowerCase().replace(' ', '') },
    goToTickets() { this.$router.push('/tickets') },
    logout() { localStorage.removeItem('ticketapp_session'); this.$router.push('/login') }
  },
  mounted() {
    const session = JSON.parse(localStorage.getItem('ticketapp_session'));
    if (!session) { this.$router.push('/login'); return }
    this.tickets = JSON.parse(localStorage.getItem('tickets')) || [];
  }
}
</script>

<style scoped>
/* Dashboard scoped rules; shared/global rules are in src/assets/legacy.css */
.dashboard-container{ max-width:1440px; margin:60px auto; padding:0 80px }
.welcome h1{ color:purple; font-size:2rem }
.stats{ display:flex; justify-content:space-between; gap:30px; margin-top:40px; flex-wrap:wrap }
.stat-card{ flex:1; min-width:250px; background:#fff; border-radius:15px; box-shadow:0 4px 15px rgba(0,0,0,0.08); text-align:center; padding:30px }
.stat-card.open{ border-top:4px solid green }
.stat-card.progress{ border-top:4px solid orange }
.stat-card.closed{ border-top:4px solid gray }
.recent-tickets{ margin-top:60px }
table{ width:100%; border-collapse:collapse; background:#fff; border-radius:10px; overflow:hidden }
table th, table td{ padding:15px; text-align:left; border-bottom:1px solid #ddd }
.status{ padding:5px 10px; border-radius:12px; color:white }
.status.open{ background:green }
.status.progress{ background:orange }
.status.closed{ background:gray }
.create-ticket{ margin-top:40px; padding:14px 28px; background:purple; color:white; border:none; border-radius:30px; display:block; margin-left:auto }
footer{ text-align:center; padding:20px; background:#fff; margin-top:80px }
</style>
