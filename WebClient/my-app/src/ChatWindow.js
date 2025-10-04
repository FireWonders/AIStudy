import React, { useEffect, useRef } from 'react';
import { FaUserCircle, FaRobot } from 'react-icons/fa';
import './ChatWindow.css';
import ChatHeader from './ChatHeader';
import LoadingIndicator from './LoadingIndicator';

import BotMessage from './BotMessage';

// [3.2. Chat Window] The main component for displaying messages and the input form.
function ChatWindow({ activeConversation, input, setInput, handleSend, isLoading }) {
  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message.
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages.length, isLoading]);

  // Helper to format the timestamp for each message.
  const formatTimestamp = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div className="chat-window-container">
      <ChatHeader channelName={activeConversation?.name} />
      {/* [3.2. 메시지 목록] Wrapper for the list of messages. */}
      <div className="messages-wrapper">
        {isLoading && <LoadingIndicator />}
        {activeConversation ? (
          activeConversation.messages.map((message, index) => (
            // [3.2. 메시지 목록] Each message container has alignment controlled by the sender.
            <div key={index} className={`message-container ${message.sender} ${(message.plotlyGraph || message.tableData) ? 'message-container-wide' : ''}`}>
              {/* [3.2. 메시지 목록] Avatar for the sender. */}
              <div className="avatar-container">
                {message.sender === 'user' ? <FaUserCircle size={40} /> : <FaRobot size={40} />}
              </div>
              <div className="message-content">
                {/* [3.2. 메시지 목록] Header with username and timestamp. */}
                <div className="message-header">
                  <span className="username">{message.sender === 'user' ? 'User' : 'EMS Helper'}</span>
                  {message.sender === 'bot' && <span className="bot-tag">BOT</span>}
                  <span className="timestamp">{formatTimestamp(message.timestamp)}</span>
                </div>
                {/* Conditionally render the correct message type. */}
                {message.sender === 'bot' ? (
                  <BotMessage 
                    thinking={message.thinking}
                    toolUse={message.toolUse}
                    answer={message.answer}
                    plotlyGraph={message.plotlyGraph}
                    tableData={message.tableData}
                  />
                ) : (
                  // [3.2. 말풍선 효과] User messages have a simple text bubble.
                  <div className="message-text">{message.text}</div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-conversation-selected">Select a conversation to start chatting.</div>
        )}
        <div ref={messagesEndRef} />
      </div>
      {/* [3.2. 입력창] The text input form at the bottom. */}
      <div className="chat-input-form">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
          placeholder={`Message #${activeConversation?.name || 'general'}`}
          rows={1}
        />
      </div>
    </div>
  );
}

export default ChatWindow;