<template>
  <div>
    <nav class="navbar">
      <div id="logo">
        <i class="fa fa-ticket" aria-hidden="true"></i>
        <h2>TicketFlow</h2>
      </div>
      <ul id="navigation">
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li><router-link to="/tickets" class="active">Tickets</router-link></li>
        <li><a href="#" @click.prevent="logout" id="logoutBtn">Logout</a></li>
      </ul>
    </nav>

    <main class="ticket-container">
      <h1>🎫 My Tickets</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(ticket, i) in tickets" :key="ticket.id">
            <td>#{{ ticket.id }}</td>
            <td>{{ ticket.title }}</td>
            <td><span :class="['status', ticket.status.toLowerCase().replace(' ', '')]">{{ ticket.status }}</span></td>
            <td>
              <button @click="onEdit(i)" class="edit-btn">Edit</button>
              <button @click="onDelete(i)" class="delete-btn">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <button id="createTicketBtn" class="create-ticket" @click="openModal(false)">+ Create New Ticket</button>
    </main>

    <div v-if="modalOpen" id="ticketModal" class="modal" @click.self="closeModal">
      <div class="modal-content">
        <h2 id="modalTitle">{{ isEdit ? 'Edit Ticket' : 'Create Ticket' }}</h2>
        <form @submit.prevent="saveTicket">
          <div class="form-group">
            <label for="ticketTitle">Title</label>
            <input type="text" v-model="form.title" id="ticketTitle" placeholder="Enter ticket title" required />
          </div>
          <div class="form-group">
            <label for="ticketStatus">Status</label>
            <select v-model="form.status" id="ticketStatus">
              <option>Open</option>
              <option>In Progress</option>
              <option>Closed</option>
            </select>
          </div>
          <div class="modal-actions">
            <button type="submit" id="saveTicketBtn">Save</button>
            <button type="button" id="cancelBtn" class="cancel" @click="closeModal">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <footer>
      <p>© 2025 TicketFlow | All Rights Reserved</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'TicketsPage',
  data() {
    return {
      tickets: [],
      modalOpen: false,
      isEdit: false,
      editIndex: null,
      form: { title: '', status: 'Open' }
    }
  },
  methods: {
    logout() { localStorage.removeItem('ticketapp_session'); this.$router.push('/login') },
    openModal(isEdit = false, ticket = null) {
      this.isEdit = isEdit;
      this.modalOpen = true;
      if (isEdit && ticket) { this.form = { title: ticket.title, status: ticket.status }; }
      else { this.form = { title: '', status: 'Open' }; }
    },
    closeModal() { this.modalOpen = false; this.editIndex = null; },
    saveTicket() {
      if (!this.form.title.trim()) return alert('Title is required.');
      if (this.editIndex !== null) {
        this.tickets[this.editIndex].title = this.form.title;
        this.tickets[this.editIndex].status = this.form.status;
      } else {
        const newTicket = { id: Math.floor(Math.random() * 9000) + 1000, title: this.form.title, status: this.form.status, date: new Date().toLocaleDateString() };
        this.tickets.push(newTicket);
      }
      localStorage.setItem('tickets', JSON.stringify(this.tickets));
      this.closeModal();
    },
    onEdit(i) { this.editIndex = i; this.openModal(true, this.tickets[i]); },
    onDelete(i) { if (confirm('Are you sure you want to delete this ticket?')) { this.tickets.splice(i,1); localStorage.setItem('tickets', JSON.stringify(this.tickets)); } }
  },
  mounted() {
    const session = JSON.parse(localStorage.getItem('ticketapp_session'));
    if (!session) { this.$router.push('/login'); return; }
    this.tickets = JSON.parse(localStorage.getItem('tickets')) || [];
  }
}
</script>

<style scoped>
/* Tickets scoped styles; common rules live in src/assets/legacy.css */
.ticket-container{ max-width:900px; margin:50px auto; background:white; border-radius:10px; padding:30px }
.ticket-container h1{ text-align:center; color:purple }
table{ width:100%; border-collapse:collapse }
th, td{ padding:12px; border-bottom:1px solid #ddd; text-align:center }
.status{ padding:5px 10px; border-radius:20px; color:white }
.status.open{ background:orange }
.status.progress{ background:royalblue }
.status.closed{ background:green }
.create-ticket{ margin-top:20px; width:100%; padding:10px; border-radius:8px; background:purple; color:white }
.modal{ display:flex; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); justify-content:center; align-items:center; z-index:1000 }
.modal-content{ background:#fff; padding:25px; border-radius:10px; width:400px }
.modal-actions{ display:flex; gap:10px }
#saveTicketBtn{ background:purple; color:#fff }
#cancelBtn{ background:#ddd }
footer{ text-align:center; margin-top:50px }
</style>
