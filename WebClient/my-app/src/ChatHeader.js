import React from 'react';
import './ChatHeader.css';

// [3.2. Chat Header] Displays the name of the currently active channel at the top of the chat window.
function ChatHeader({ channelName }) {
  return (
    <div className="chat-header-container">
      <div className="channel-title">
        <span className="channel-hash">#</span>
        <span className="channel-name">{channelName || 'general'}</span>
      </div>
    </div>
  );
}

export default ChatHeader;