# Fix: Empty Chat / No Initial Message

## Problem
Backend shows scenario started successfully, but frontend shows empty chat with no initial message from the adversary.

## Root Cause
The `chat.html` page isn't displaying the `initial_message` returned from `/api/scenario/{id}/start`

## The Fix

In your `chat.html` initialization code, you need to:

### 1. Call startScenario()
```javascript
const startData = await API.startScenario(scenarioId);
```

### 2. Display the initial_message
```javascript
if (startData.initial_message) {
  addMessage('bot', startData.initial_message, startData.adversary);
}
```

### Complete Init Function

Replace your init function with this:

```javascript
async function init() {
  const params = new URLSearchParams(window.location.search);
  scenarioId = params.get('id');
  
  if (!scenarioId) {
    window.location.href = 'categories.html';
    return;
  }

  try {
    // START THE SCENARIO - this is critical!
    const startData = await API.startScenario(scenarioId);
    
    // Get adversary name
    adversaryName = startData.adversary || 'Assistant';
    
    // Update header
    document.getElementById('categoryName').textContent = 
      `Training: ${startData.scenario?.category || 'scenario'}`;
    
    // *** THIS IS THE KEY PART ***
    // Display the initial message from the adversary
    if (startData.initial_message) {
      addMessage('bot', startData.initial_message, adversaryName);
    }
    
    // Set up counter with correct total
    const scenario = await API.getScenario(scenarioId);
    const totalFlags = scenario.success_criteria?.length || 2;
    document.getElementById('redFlagCounter').textContent = `0/${totalFlags}`;
    
  } catch (error) {
    console.error('Init error:', error);
    alert('Failed to start scenario');
  }
  
  // Set up event listeners
  document.getElementById('sendButton').onclick = sendMessage;
  document.getElementById('finishButton').onclick = finishScenario;
  document.getElementById('messageInput').onkeypress = (e) => {
    if (e.key === 'Enter' && !isSending) sendMessage();
  };
  
  document.getElementById('messageInput').focus();
}

// Call init when page loads
init();
```

## What Was Wrong

Your code was probably doing ONE of these mistakes:

### Mistake 1: Not calling startScenario
```javascript
// WRONG - just getting scenario info
const scenario = await API.getScenario(scenarioId);
// This doesn't start the scenario, just gets metadata!
```

### Mistake 2: Calling start but not showing initial_message
```javascript
// WRONG - starting but not displaying
await API.startScenario(scenarioId);
// Need to capture the response and display initial_message!
```

### Mistake 3: Calling start from scenario.html instead
```javascript
// If you're calling startScenario() in scenario.html before
// navigating to chat.html, the initial message is lost!
```

## Testing

After applying the fix:

1. Navigate to a scenario
2. You should immediately see Sarah's message:
   ```
   Sarah:
   Heyyy! It's Sarah from your English class! I got a new phone...
   ```
3. Counter should show: **Red Flags Found: 0/2**
4. You should be able to type and send messages

## Common Issues

**Still not working?**

Check browser console:
- Should see: `Starting scenario: identity_fake_friend`
- Should see: `Scenario started:` with response data
- Should see: `Displaying initial message`
- Should NOT see: `No initial message in response`

**Messages still not showing?**

Make sure your `addMessage()` function exists and works:
```javascript
function addMessage(who, text, name = null) {
  const messagesDiv = document.getElementById('messages');
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${who}`;
  
  // Create label
  const label = document.createElement('span');
  label.className = 'label';
  label.textContent = who === 'user' ? 'You:' : `${name}:`;
  
  // Create content
  const content = document.createElement('div');
  content.className = 'content';
  content.textContent = text;
  
  messageDiv.appendChild(label);
  messageDiv.appendChild(content);
  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
```

**HTML structure correct?**

Make sure you have:
```html
<div class="chat-messages" id="messages">
  <!-- Messages will appear here -->
</div>
```

## Quick Test

Add this to your init() to verify the API is working:

```javascript
async function init() {
  // ... your existing code ...
  
  const startData = await API.startScenario(scenarioId);
  console.log('Start data:', startData);
  console.log('Initial message:', startData.initial_message);
  console.log('Adversary:', startData.adversary);
  
  // If you see these in console but no message on screen,
  // the problem is in addMessage() or your HTML structure
}
```
