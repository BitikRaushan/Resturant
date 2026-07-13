import { useState, useEffect } from 'react';
import { queryService } from '../services/api';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [history, setHistory] = useState([
    { id: 1, title: 'High earning employees', query: 'Show employees with salary > 50000' },
    { id: 2, title: 'Students from Bihar state', query: 'Find students from Bihar' },
  ]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Dynamic History generation
    if (!history.some(h => h.query.toLowerCase() === text.toLowerCase())) {
      setHistory(prev => [{ id: Date.now(), title: text.slice(0, 24) + '...', query: text }, ...prev]);
    }

    try {
      const data = await queryService.generateQuery(text);
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Here is the optimized SQL execution plan built for your query:`,
        query: data.query,
        result: data.result,
        executed: false
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      showToast('Failed to reach AI parsing model.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, setMessages, isLoading, toast, showToast, history, handleSendMessage };
}