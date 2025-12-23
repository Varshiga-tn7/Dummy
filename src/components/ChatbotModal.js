import React, { useState, useEffect } from 'react';
import styles from './ChatbotModal.module.css';

const ChatbotModal = ({ isOpen, onClose, context, title }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Auto-generate initial prompt based on context
      const initialMessage = {
        id: 1,
        type: 'bot',
        text: `Hello! I'm here to help you analyze "${title}". ${
          context || 'Ask me any questions about this data.'
        }`,
        timestamp: new Date(),
      };
      setMessages([initialMessage]);
    }
  }, [isOpen, context, title]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const userMessage = {
        id: messages.length + 1,
        type: 'user',
        text: inputValue,
        timestamp: new Date(),
      };

      setMessages([...messages, userMessage]);

      // Simulate bot response
      setTimeout(() => {
        const botMessage = {
          id: messages.length + 2,
          type: 'bot',
          text: `Thank you for your question: "${inputValue}". Based on the ${title} data, I can provide insights about financial metrics, risk analysis, and efficiency patterns. How can I help you further?`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      }, 500);

      setInputValue('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Financial AI Assistant</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.messagesContainer}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${styles.message} ${styles[message.type]}`}
            >
              <div className={styles.messageContent}>{message.text}</div>
            </div>
          ))}
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything about this data..."
            className={styles.inputField}
          />
          <button
            onClick={handleSendMessage}
            className={styles.sendButton}
            disabled={!inputValue.trim()}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotModal;
