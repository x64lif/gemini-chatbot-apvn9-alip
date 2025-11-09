const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const chatHistory = [];

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  chatHistory.push({ role: 'user', parts: [{ text: userMessage }] });
  input.value = '';

  // Show a thinking message and get a reference to it
  const thinkingMessage = appendMessage('bot', 'Gemini is thinking...');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages: chatHistory }),
    });

    if (!response.ok) {
      throw new Error('Failed to get response from server.');
    }

    const data = await response.json();
    const botMessage = data.result;

    if (botMessage) {
      // Update the "thinking" message with the actual response
      thinkingMessage.textContent = botMessage;
      chatHistory.push({ role: 'model', parts: [{ text: botMessage }] });
    } else {
      thinkingMessage.textContent = 'Sorry, no response was received.';
    }
  } catch (error) {
    console.error('Error:', error);
    thinkingMessage.textContent = 'Sorry, something went wrong. Please try again.';
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg; // Return the message element
}
