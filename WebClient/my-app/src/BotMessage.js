import React, { useState, useEffect } from 'react';
import './BotMessage.css';

// [3.2. LLM 답변 형식] Renders the bot's complex message with collapsible sections.
function BotMessage({ thinking, command, answer }) {
  // State to manage the sequential appearance of the message sections.
  const [visibleSection, setVisibleSection] = useState('thinking');

  // This effect simulates the sequential revealing of the bot's response.
  useEffect(() => {
    const timeouts = [];
    if (thinking) {
      timeouts.push(setTimeout(() => setVisibleSection('command'), 700));
    }
    if (command) {
      timeouts.push(setTimeout(() => setVisibleSection('answer'), 1400));
    }

    return () => timeouts.forEach(clearTimeout);
  }, [thinking, command]);

  return (
    <div className="bot-message-container">
      {/* The 'thinking' section, collapsible by default. */}
      {thinking && (
        <details className="bot-message-section">
          <summary>Thinking...</summary>
          <div className="section-content">
            <pre>{thinking}</pre>
          </div>
        </details>
      )}
      {/* The 'command' section, appears after 'thinking' and is collapsible. */}
      {(visibleSection === 'command' || visibleSection === 'answer') && command && (
        <details className="bot-message-section">
          <summary>Command</summary>
          <div className="section-content">
            <pre><code>{command}</code></pre>
          </div>
        </details>
      )}
      {/* The final 'answer' section, appears last and is always visible. */}
      {(visibleSection === 'answer') && answer && (
        <div className="bot-message-section answer-section">
            <div className="section-content">
                {answer}
            </div>
        </div>
      )}
    </div>
  );
}

export default BotMessage;
