class ChatApp {
    constructor() {
        this.conversationHistory = [];
        this.isLoading = false;
        
        this.initializeElements();
        this.attachEventListeners();
        this.setupSuggestions();
    }

    initializeElements() {
        this.chatForm = document.getElementById('chat-form');
        this.chatInput = document.getElementById('chat-input');
        this.sendButton = document.getElementById('send-btn');
        this.chatMessages = document.getElementById('chat-messages');
        this.loadingElement = document.getElementById('loading');
        this.newChatButton = document.getElementById('new-chat-btn');
        this.noMessagesElement = document.getElementById('no-messages');
        this.suggestionsElement = document.getElementById('chat-suggestions');
    }

    attachEventListeners() {
        this.chatForm.addEventListener('submit', (e) => this.handleSubmit(e));
        this.chatInput.addEventListener('input', () => this.adjustTextareaHeight());
        this.chatInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.newChatButton.addEventListener('click', () => this.resetConversation());
    }

    setupSuggestions() {
        const suggestions = [
            "What should I do if someone is drowning?",
            "How do I signal for help in the wilderness?",
            "First aid for severe bleeding",
            "How to build an emergency shelter?",
            "What to do during an earthquake?",
            "How to purify water in survival situations?",
            "Signs of hypothermia and treatment",
            "Emergency evacuation procedures"
        ];

        suggestions.forEach(suggestion => {
            const suggestionElement = document.createElement('div');
            suggestionElement.className = 'suggestion-item';
            suggestionElement.textContent = suggestion;
            suggestionElement.addEventListener('click', () => {
                this.chatInput.value = suggestion;
                this.handleSubmit(new Event('submit'));
            });
            this.suggestionsElement.appendChild(suggestionElement);
        });

        this.showSuggestions();
    }

    showSuggestions() {
        if (this.conversationHistory.length === 0) {
            this.suggestionsElement.style.display = 'block';
        }
    }

    hideSuggestions() {
        this.suggestionsElement.style.display = 'none';
    }

    adjustTextareaHeight() {
        this.chatInput.style.height = 'auto';
        this.chatInput.style.height = Math.min(this.chatInput.scrollHeight, 120) + 'px';
    }

    handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.handleSubmit(e);
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const message = this.chatInput.value.trim();
        if (!message || this.isLoading) return;

        this.hideSuggestions();
        this.hideNoMessages();
        
        // Add user message to UI
        this.addMessage(message, 'user');
        
        // Clear input
        this.chatInput.value = '';
        this.adjustTextareaHeight();
        
        // Add to conversation history
        this.conversationHistory.push({ role: 'user', content: message });
        
        // Show loading
        this.setLoading(true);
        
        try {
            const response = await this.sendMessage(message);
            this.addMessage(response.message, 'assistant');
            this.conversationHistory.push({ role: 'assistant', content: response.message });
        } catch (error) {
            console.error('Error sending message:', error);
            this.addMessage('Sorry, I encountered an error processing your message. Please try again.', 'assistant');
        } finally {
            this.setLoading(false);
        }
    }

    async sendMessage(message) {
        const response = await fetch('/api/chat/message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                conversationHistory: this.conversationHistory
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    }

    addMessage(content, sender) {
        const messageElement = document.createElement('div');
        messageElement.className = `message-item ${sender}`;

        const avatar = document.createElement('div');
        avatar.className = `message-avatar ${sender}`;
        avatar.textContent = sender === 'user' ? 'U' : 'AI';

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';

        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.textContent = content;

        messageContent.appendChild(messageText);
        messageElement.appendChild(avatar);
        messageElement.appendChild(messageContent);

        this.chatMessages.appendChild(messageElement);
        this.scrollToBottom();
    }

    hideNoMessages() {
        this.noMessagesElement.style.display = 'none';
    }

    setLoading(loading) {
        this.isLoading = loading;
        this.loadingElement.style.display = loading ? 'flex' : 'none';
        this.sendButton.disabled = loading;
        this.chatInput.disabled = loading;
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    resetConversation() {
        this.conversationHistory = [];
        this.chatMessages.innerHTML = '';
        this.chatMessages.appendChild(this.noMessagesElement);
        this.noMessagesElement.style.display = 'block';
        this.showSuggestions();
        this.chatInput.focus();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatApp();
});