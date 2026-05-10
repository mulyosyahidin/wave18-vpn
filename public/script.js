// Cache DOM elements
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// Maintain conversation history to match backend requirements
const conversationHistory = [];

/**
 * Creates and appends a message element to the chat box.
 * @param {string} role - The role of the sender ('user' or 'model').
 * @param {string} text - The message content.
 * @returns {HTMLElement} The created DOM element.
 */
function appendMessage(role, text) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', role);
  messageDiv.textContent = text;
  
  chatBox.appendChild(messageDiv);
  
  // Auto-scroll to the bottom of the chat box
  chatBox.scrollTo({
    top: chatBox.scrollHeight,
    behavior: 'smooth'
  });
  
  return messageDiv;
}

// Handle form submission
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const text = userInput.value.trim();
  if (!text) return;

  // 1. Add user message to UI and history state
  appendMessage('user', text);
  conversationHistory.push({ role: 'user', text });

  // Clear input and briefly disable it to prevent spamming requests
  userInput.value = '';
  userInput.disabled = true;

  // 2. Show temporary "Thinking..." bot message
  const thinkingElement = appendMessage('model', 'Thinking...');

  try {
    // 3. Send POST request to backend API
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ conversation: conversationHistory }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    // 4. Handle successful response
    if (data && typeof data.result === 'string') {
      // Replace "Thinking..." text with the actual AI reply
      thinkingElement.textContent = data.result;
      
      // Save the AI's reply to the conversation history
      conversationHistory.push({ role: 'model', text: data.result });
    } else {
      throw new Error('Invalid response format received from server.');
    }

  } catch (error) {
    console.error('Chat API Error:', error);
    
    // 5. Handle errors by displaying a failure message in place of the thinking node
    thinkingElement.textContent = 'Sorry, failed to get response from server.';
    thinkingElement.classList.add('error');
    
    // Note: We deliberately do NOT push errors into conversationHistory 
    // so corrupted context isn't sent on subsequent user prompts.
  } finally {
    // Re-enable input, restore focus, and ensure perfect scroll position
    userInput.disabled = false;
    userInput.focus();
    chatBox.scrollTo({
      top: chatBox.scrollHeight,
      behavior: 'smooth'
    });
  }
});