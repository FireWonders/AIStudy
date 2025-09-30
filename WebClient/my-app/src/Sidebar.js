import React from 'react';
import { FaPlus, FaDownload } from 'react-icons/fa';
import './Sidebar.css';

// [3.2. Sidebar] Displays the list of conversations (channels) and main action buttons.
function Sidebar({ conversations, activeConversationId, setActiveConversationId, handleNewConversation, editingConversationId, setEditingConversationId, editingName, setEditingName, handleSaveName, handleDownloadChatlog }) {
  return (
    <div className="sidebar-container">
      {/* Header for the sidebar */}
      <div className="sidebar-header">
        <h3>EMS Helper</h3>
      </div>
      {/* List of conversation channels */}
      <div className="channel-list">
        <div className="channel-category-header">Text Channels</div>
        {conversations.map(conv => (
          <div
            key={conv.id}
            className={`channel-item ${conv.id === activeConversationId ? 'active' : ''}`}
            onClick={() => setActiveConversationId(conv.id)}
          >
            <span className="channel-hash">#</span>
            {/* [2. 핵심 기능 - 대화 이름 변경] When editing, show an input field. Otherwise, show the name. */}
            {editingConversationId === conv.id ? (
              <input
                type="text"
                value={editingName}
                onChange={(e) => setEditingName(e.target.value)}
                onBlur={() => handleSaveName(conv.id)}
                onKeyPress={(e) => e.key === 'Enter' && handleSaveName(conv.id)}
                autoFocus
              />
            ) : (
              <span className="channel-name" onDoubleClick={() => {
                setEditingConversationId(conv.id);
                setEditingName(conv.name);
              }}>
                {conv.name}
              </span>
            )}
          </div>
        ))}
      </div>
      {/* Footer containing action buttons */}
      <div className="sidebar-footer">
        <button className="sidebar-btn" onClick={handleNewConversation}><FaPlus /> New Chat</button>
        <button className="sidebar-btn" onClick={handleDownloadChatlog}><FaDownload /> Download Log</button>
      </div>
    </div>
  );
}

export default Sidebar;