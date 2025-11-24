//
// === Cybersafer API Client ===
// Works with the FastAPI backend (cybers.py)
//

const API = {
  // Fetch grouped scenarios from /api/scenarios
  async getScenarios() {
    const res = await fetch("/api/scenarios");
    if (!res.ok) throw new Error("Failed to fetch /api/scenarios");
    return res.json();
  },

  // Fetch details for a single scenario
  async getScenario(id) {
    const res = await fetch(`/api/scenario/${id}`);
    if (!res.ok) throw new Error(`Scenario '${id}' not found`);
    return res.json();
  },

  // Start a specific scenario
  async startScenario(id) {
    const res = await fetch(`/api/scenario/${id}/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });
    if (!res.ok) throw new Error("Failed to start scenario");
    return res.json();
  },

  // Stream chat tokens
  async sendChat(message) {
    return fetch("/api/chat/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
  },

  // Complete a scenario and get final score
  async completeScenario() {
    const res = await fetch("/api/scenario/complete", { method: "POST" });
    if (!res.ok) throw new Error("Could not complete scenario");
    return res.json();
  },

  // Query /api/scenario/status for polling
  async getScenarioStatus() {
    const res = await fetch("/api/scenario/status");
    if (!res.ok) throw new Error("Failed to get scenario status");
    return res.json();
  }
};


//
// === Streaming + Counter Logic (your original file) ===
//

// Update bot message incrementally
function updateLastMessage(chunk) {
  const messagesDiv = document.getElementById('messages');
  let lastMsg = messagesDiv.lastElementChild;

  // Counter marker e.g. [COUNTER:1/3]
  if (chunk.startsWith('[COUNTER:') && chunk.includes(']')) {
    const match = chunk.match(/\[COUNTER:(\d+)\/(\d+)\]/);
    if (match) {
      const [_, current, total] = match;
      updateCounter(parseInt(current), parseInt(total));
      chunk = chunk.replace(/\[COUNTER:\d+\/\d+\]\n?/, '');
      if (!chunk) return;
    }
  }

  if (!lastMsg || !lastMsg.classList.contains('bot') || lastMsg.dataset.complete) {
    lastMsg = document.createElement('div');
    lastMsg.className = 'message bot';

    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = `${adversaryName}:`;

    const content = document.createElement('div');
    content.className = 'content';
    content.textContent = '';

    lastMsg.appendChild(label);
    lastMsg.appendChild(content);
    messagesDiv.appendChild(lastMsg);
  }

  const content = lastMsg.querySelector('.content');
  content.textContent += chunk;
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Update counter (header + progress bar)
function updateCounter(current, total) {
  const counterElement = document.getElementById('redFlagCounter');
  if (counterElement) {
    counterElement.textContent = `${current}/${total}`;
  }

  const progressBar = document.querySelector('.progress-bar');
  if (progressBar && total > 0) {
    const percentage = (current / total) * 100;
    progressBar.style.width = `${percentage}%`;
  }

  console.log(`🚩 Counter updated: ${current}/${total}`);
}

// Polling fallback (optional)
let statusCheckInterval = null;

function startStatusPolling() {
  if (statusCheckInterval) return;

  statusCheckInterval = setInterval(async () => {
    try {
      const status = await API.getScenarioStatus();
      if (status.active) {
        updateCounter(status.red_flags_found, status.red_flags_required);
      } else {
        stopStatusPolling();
      }
    } catch (error) {
      console.error('Status check failed:', error);
    }
  }, 2000);
}

function stopStatusPolling() {
  if (statusCheckInterval) {
    clearInterval(statusCheckInterval);
    statusCheckInterval = null;
  }
}

