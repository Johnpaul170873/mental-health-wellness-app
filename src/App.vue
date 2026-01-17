<script setup>
import { ref, nextTick } from 'vue'
// I-import ang AI service mula sa Activity 4
import { getAiMessage } from './services/aiService'

// Logic para sa Navigation
const currentPage = ref('home')
const setPage = (page) => {
  currentPage.value = page
}

// --- AI Chat Logic ---
const userInput = ref('')
const isTyping = ref(false)
const cooldownActive = ref(false)
const cooldownTimer = ref(0)

const chatMessages = ref([
  { role: 'ai', text: 'Nandito ako para makinig. Ano ang nasa isip mo?' }
])

// Function para sa Cooldown (Iwas 429 Error)
const startCooldown = () => {
  cooldownActive.value = true
  cooldownTimer.value = 10 // 10 seconds wait time
  
  const interval = setInterval(() => {
    cooldownTimer.value--
    if (cooldownTimer.value <= 0) {
      clearInterval(interval)
      cooldownActive.value = false
    }
  }, 1000)
}

const sendMessage = async () => {
  if (!userInput.value.trim() || isTyping.value || cooldownActive.value) return

  // 1. Idagdag ang message ng user sa screen
  const userText = userInput.value
  chatMessages.value.push({ role: 'user', text: userText })
  userInput.value = ''

  // Auto-scroll pababa
  await nextTick()
  const history = document.querySelector('.chat-history')
  if (history) history.scrollTop = history.scrollHeight

  // 2. Simulan ang loading
  isTyping.value = true

  // 3. Tawagin ang AI Service
  const response = await getAiMessage(userText)

  // 4. Idagdag ang sagot ng AI sa screen
  chatMessages.value.push({ role: 'ai', text: response })
  isTyping.value = false
  
  // Magsisimula ang cooldown timer
  startCooldown()

  // Auto-scroll ulit
  await nextTick()
  if (history) history.scrollTop = history.scrollHeight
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
          <div class="chat-history">
            <div v-for="(msg, index) in chatMessages" :key="index" 
                 :class="['chat-bubble', msg.role === 'user' ? 'user-bubble' : 'ai-bubble']">
              {{ msg.text }}
            </div>
            
            <div v-if="isTyping" class="chat-bubble ai-bubble typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>

          <div class="chat-input">
            <input 
              v-model="userInput" 
              type="text" 
              placeholder="Mag-type ng mensahe..." 
              @keyup.enter="sendMessage"
              :disabled="cooldownActive"
            >
            <button @click="sendMessage" :disabled="isTyping || cooldownActive || !userInput.trim()">
              <span v-if="isTyping">...</span>
              <span v-else-if="cooldownActive">{{ cooldownTimer }}s</span>
              <span v-else>Send</span>
            </button>
          </div>
          <p v-if="cooldownActive" class="cooldown-note">Please wait for the cooldown to avoid API limits.</p>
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

/* Checklist */
.checklist { text-align: left; max-width: 300px; margin: 0 auto; line-height: 2; }

/* --- AI Chat Styles --- */
.chat-container { background: #eee; padding: 20px; border-radius: 15px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); }
.chat-history { 
  display: flex; 
  flex-direction: column; 
  gap: 10px; 
  height: 350px; 
  overflow-y: auto; 
  margin-bottom: 20px; 
  padding: 10px;
  scroll-behavior: smooth;
}
.chat-bubble { padding: 12px 18px; border-radius: 18px; max-width: 80%; word-wrap: break-word; line-height: 1.4; }
.ai-bubble { background: white; align-self: flex-start; color: #333; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.user-bubble { background: #4a7c59; align-self: flex-end; color: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }

/* Typing Indicator Animation */
.typing-indicator { display: flex; gap: 4px; padding: 15px !important; }
.typing-indicator span { 
  width: 8px; height: 8px; background: #8fb9a8; border-radius: 50%; 
  animation: bounce 1.4s infinite ease-in-out both; 
}
.typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
.typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
@keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }

.chat-input { display: flex; gap: 10px; }
.chat-input input { flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 8px; outline: none; }
.chat-input input:focus { border-color: #4a7c59; }
.chat-input button { 
  min-width: 80px;
  padding: 10px 20px; 
  background: #4a7c59; 
  color: white; 
  border: none; 
  border-radius: 8px; 
  cursor: pointer; 
  font-weight: bold;
}
.chat-input button:disabled { background: #ccc; cursor: not-allowed; }

.cooldown-note { font-size: 0.75rem; color: #888; margin-top: 8px; text-align: center; }

/* Footer */
.footer { text-align: center; padding: 20px; font-size: 0.8rem; border-top: 1px solid #eee; color: #999; }
</style>