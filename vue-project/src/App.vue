<script setup>
import { ref } from 'vue'

// Logic para sa Navigation (Manual Routing)
const currentPage = ref('home')

const setPage = (page) => {
  currentPage.value = page
}
</script>

<template>
  <div class="app-container">
    <nav class="navbar">
      <div class="logo">🌿 MindWell</div>
      <div class="nav-links">
        <button @click="setPage('home')" :class="{ active: currentPage === 'home' }">Home</button>
        <button @click="setPage('breathing')" :class="{ active: currentPage === 'breathing' }">Breathing</button>
        <button @click="setPage('wellness')" :class="{ active: currentPage === 'wellness' }">Wellness</button>
        <button @click="setPage('ai')" :class="{ active: currentPage === 'ai' }">AI Support</button>
      </div>
    </nav>

    <main class="content">
      
      <section v-if="currentPage === 'home'" class="view-section">
        <div class="hero">
          <h1>Kumusta ang iyong isipan ngayon?</h1>
          <p>Ang iyong ligtas na espasyo para sa mental wellness.</p>
          <div class="feature-grid">
            <div class="feat-card" @click="setPage('breathing')">🌬️ Mag-Hinga</div>
            <div class="feat-card" @click="setPage('wellness')">✅ Wellness</div>
          </div>
        </div>
      </section>

      <section v-if="currentPage === 'breathing'" class="view-section">
        <h2>Breathing Exercise</h2>
        <p>Huminga nang malalim kasabay ng bilog.</p>
        <div class="circle-container">
          <div class="breath-circle"></div>
        </div>
      </section>

      <section v-if="currentPage === 'wellness'" class="view-section">
        <h2>Wellness Checklist</h2>
        <div class="checklist">
          <label><input type="checkbox"> Uminom ng 8 basong tubig</label>
          <label><input type="checkbox"> Nag-meditate ng 5 mins</label>
          <label><input type="checkbox"> Nagpasalamat sa sarili</label>
        </div>
      </section>

      <section v-if="currentPage === 'ai'" class="view-section">
        <h2>AI Support Chat</h2>
        <div class="chat-container">
          <div class="chat-bubble">Nandito ako para makinig. Ano ang nasa isip mo?</div>
          <div class="chat-input">
            <input type="text" placeholder="Type here...">
            <button>Send</button>
          </div>
        </div>
      </section>

    </main>

    <footer class="footer">
      <p>&copy; 2026 Mental Health Wellness App. Built with Vue.js.</p>
    </footer>
  </div>
</template>

<style>
/* Global CSS */
body { font-family: 'Segoe UI', sans-serif; margin: 0; background: #fdfdfd; color: #333; }
.app-container { display: flex; flex-direction: column; min-height: 100vh; }

/* Navbar CSS */
.navbar { display: flex; justify-content: space-between; padding: 1rem 5%; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
.logo { font-size: 1.5rem; font-weight: bold; color: #4a7c59; }
.nav-links button { background: none; border: none; margin-left: 15px; cursor: pointer; color: #666; font-size: 1rem; }
.nav-links button.active { color: #4a7c59; font-weight: bold; border-bottom: 2px solid #4a7c59; }

/* Content & Layout */
.content { flex: 1; padding: 40px 5%; display: flex; justify-content: center; }
.view-section { width: 100%; max-width: 800px; animation: fadeIn 0.4s ease; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

/* Hero & Cards */
.hero { background: #f0f7f4; padding: 50px; border-radius: 20px; text-align: center; }
.feature-grid { display: flex; gap: 20px; justify-content: center; margin-top: 30px; }
.feat-card { background: white; padding: 20px; border-radius: 10px; cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }

/* Breathing Animation */
.circle-container { height: 300px; display: flex; align-items: center; justify-content: center; }
.breath-circle { 
  width: 150px; height: 150px; background: #8fb9a8; border-radius: 50%; 
  animation: breathe 8s infinite ease-in-out; 
}
@keyframes breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.6); } }

/* Checklist & Chat */
.checklist { text-align: left; max-width: 300px; margin: 0 auto; line-height: 2; }
.chat-container { background: #eee; padding: 20px; border-radius: 15px; }
.chat-bubble { background: white; padding: 10px; border-radius: 10px; margin-bottom: 20px; text-align: left; }
.chat-input { display: flex; gap: 10px; }
.chat-input input { flex: 1; padding: 10px; border: none; border-radius: 5px; }

/* Footer */
.footer { text-align: center; padding: 20px; font-size: 0.8rem; border-top: 1px solid #eee; color: #999; }
</style>