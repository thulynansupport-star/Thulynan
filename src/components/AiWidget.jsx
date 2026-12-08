
import React, { useState, useRef, useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

const botReplies = {
  pricing:
    'We offer transparent milestone-based pricing for deliverables or dedicated monthly retainers for ongoing builds. Would you like our founders to provide a customized quote?',
  quoteYes: `Great! Please share your project goals in our Contact form below (or email ${SITE_CONFIG.contact.email}), and our founders will send a tailored quote within 1 business day.`,
  acknowledge:
    "You're welcome! Feel free to ask if you have any other questions about our AI agents, automations, or web platforms.",
  decline:
    'No problem at all! Take your time exploring, and let me know if you have questions about timelines, tech stack, or automation.',
  greeting:
    "Hi there! 👋 I can help with questions about Thulynan's AI agents, workflow automations, web platforms, or sprint pricing. What are you looking to build?",
  contact: `You can reach our founders directly via the Contact form below or at ${SITE_CONFIG.contact.email} — we reply within 1 business day.`,
  ai:
    'We build private RAG knowledge base agents, custom customer support bots, and autonomous operational pipelines using frontier LLMs and custom API integrations with strict zero-data retention privacy.',
  automation:
    'We connect your CRM, email, billing, and internal tools with custom APIs and webhooks to eliminate repetitive manual work.',
  web:
    'We engineer high-performance websites, client portals, and custom SaaS platforms tailored for speed, SEO, and conversion.',
  speed:
    'We deliver as swiftly as your project requirements and business urgency demand, providing working software demos across each milestone.',
  default: `Thanks for reaching out! Share a bit about what you're looking to build (AI agent, automation, or web platform), or drop your work email in the Contact form below for a reply within 1 business day.`,
};

const AFFIRMATIVE_RE = /^(yes|yeah|yep|yup|sure|ok|okay|please|go ahead|sounds good|definitely|of course|y)[!. ]*$/i;
const THANKS_RE = /\b(thank|thanks|thx|got it|cool|awesome|great|nice)\b/i;
const NEGATIVE_RE = /^(no|nope|nah|not now|later|no thanks)[!. ]*$/i;
const GREETING_RE = /^(hi|hello|hey|hii|good morning|good afternoon|good evening)[!. ]*$/i;

export default function AiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [lastTopic, setLastTopic] = useState('init');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! 👋 I'm Thulynan's assistant. Ask me about our custom AI agents, automation sprint pricing, or web engineering timelines.",
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const chatBodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = (textToSend) => {
    const query = (textToSend !== undefined ? textToSend : inputVal).trim();
    if (!query) return;

    // Append user message
    setMessages((prev) => [...prev, { sender: 'user', text: query }]);
    setInputVal('');

    // Determine context-aware bot reply with slight delay
    setTimeout(() => {
      const lower = query.toLowerCase();
      let replyText = botReplies.default;
      let nextTopic = 'default';

      if (lastTopic === 'pricing' && AFFIRMATIVE_RE.test(lower)) {
        replyText = botReplies.quoteYes;
        nextTopic = 'quote_accepted';
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (lastTopic === 'pricing' && NEGATIVE_RE.test(lower)) {
        replyText = botReplies.decline;
        nextTopic = 'declined';
      } else if (
        (lastTopic === 'quote_accepted' || lastTopic === 'contact' || lastTopic === 'default') &&
        (AFFIRMATIVE_RE.test(lower) || THANKS_RE.test(lower))
      ) {
        replyText = botReplies.acknowledge;
        nextTopic = 'acknowledged';
      } else if (THANKS_RE.test(lower)) {
        replyText = botReplies.acknowledge;
        nextTopic = 'acknowledged';
      } else if (GREETING_RE.test(lower)) {
        replyText = botReplies.greeting;
        nextTopic = 'greeting';
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('pricing') || lower.includes('quote')) {
        replyText = botReplies.pricing;
        nextTopic = 'pricing';
      } else if (lower.includes('contact') || lower.includes('email') || lower.includes('call') || lower.includes('meet')) {
        replyText = botReplies.contact;
        nextTopic = 'contact';
      } else if (lower.includes('ai') || lower.includes('agent') || lower.includes('bot') || lower.includes('rag')) {
        replyText = botReplies.ai;
        nextTopic = 'ai';
      } else if (lower.includes('automat') || lower.includes('workflow') || lower.includes('integrat')) {
        replyText = botReplies.automation;
        nextTopic = 'automation';
      } else if (lower.includes('web') || lower.includes('site') || lower.includes('saas') || lower.includes('platform')) {
        replyText = botReplies.web;
        nextTopic = 'web';
      } else if (
        lower.includes('fast') ||
        lower.includes('speed') ||
        lower.includes('timeline') ||
        lower.includes('week') ||
        lower.includes('mvp')
      ) {
        replyText = botReplies.speed;
        nextTopic = 'speed';
      }

      setLastTopic(nextTopic);
      setMessages((prev) => [...prev, { sender: 'bot', text: replyText }]);
    }, 400);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="ai-widget-wrap">
      {/* Trigger Button */}
      <button
        className="ai-trigger-btn"
        id="aiChatTrigger"
        aria-label="Open Thulynan AI Assistant"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <span className="ai-pulse-dot" aria-hidden="true"></span>
      </button>

      {/* Chat Window */}
      <div
        className={`ai-chat-window ${isOpen ? 'active' : ''}`}
        id="aiChatWindow"
        role="dialog"
        aria-modal="true"
        aria-label="Thulynan AI Assistant"
      >
        <div className="chat-head">
          <div>
            <div className="chat-head-title">
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span>
              Thulynan AI Assistant
            </div>
            <span className="chat-head-sub">Your AI-powered partner</span>
          </div>
          <button
            className="chat-close-btn"
            id="aiChatClose"
            aria-label="Close chat window"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            ✕
          </button>
        </div>

        <div className="chat-body" id="chatBody" ref={chatBodyRef}>
          {messages.map((m, idx) => (
            <div key={idx} className={`chat-msg ${m.sender}`}>
              {m.text}
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="chat-quick-suggestions">
          <button
            className="quick-chip"
            type="button"
            onClick={() => handleSendMessage('How does sprint pricing work?')}
          >
            Pricing model
          </button>
          <button
            className="quick-chip"
            type="button"
            onClick={() => handleSendMessage('Can you build custom AI agents?')}
          >
            AI agent capabilities
          </button>
          <button
            className="quick-chip"
            type="button"
            onClick={() => handleSendMessage('How fast can you build our MVP?')}
          >
            Delivery speed
          </button>
        </div>

        <div className="chat-footer">
          <input
            className="chat-input"
            id="chatInput"
            type="text"
            ref={inputRef}
            placeholder="Ask about services or pricing..."
            aria-label="Chat input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="chat-send-btn"
            id="chatSendBtn"
            type="button"
            onClick={() => handleSendMessage()}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

