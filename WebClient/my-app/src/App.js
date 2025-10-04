import React, { useState, useEffect } from 'react';
import './App.css';
import ServerBar from './ServerBar';
import Sidebar from './Sidebar';
import ChatWindow from './ChatWindow';

// App Component: The root component that orchestrates the entire application.
function App() {
  // == STATE MANAGEMENT (see webclient.md sections 2 & 3) ==
  // conversations: Stores all chat data (messages, names, IDs).
  const [conversations, setConversations] = useState([]);
  // activeConversationId: Tracks the currently selected conversation.
  const [activeConversationId, setActiveConversationId] = useState(null);
  // input: The current value of the message input field.
  const [input, setInput] = useState('');
  // editingConversationId/Name: State for handling conversation renaming.
  const [editingConversationId, setEditingConversationId] = useState(null);
  const [editingName, setEditingName] = useState('');
  // isLoading: Tracks when waiting for a response from the LLM.
  const [isLoading, setIsLoading] = useState(false);

  // Effect to initialize the first conversation on startup.
  useEffect(() => {
    if (conversations.length === 0) {
      const newConversationId = Date.now();
      setConversations([{
        id: newConversationId,
        name: 'general',
        messages: [],
      }]);
      setActiveConversationId(newConversationId);
    }
  }, [conversations.length]);

  // == CORE FEATURES (see webclient.md section 2) ==

  // [2. 핵심 기능 - 대화 관리] Creates a new conversation channel.
  const handleNewConversation = () => {
    const newConversation = {
      id: Date.now(),
      name: `new-chat-${conversations.length}`,
      messages: [],
    };
    setConversations([...conversations, newConversation]);
    setActiveConversationId(newConversation.id);
  };

  // [2. 핵심 기능 - LLM 통신] Handles sending a user message and calling the backend API.
  const handleSend = async () => {
    if (input.trim() && activeConversationId) {
      const userMessage = { text: input, sender: 'user', timestamp: new Date() };
      
      // Immediately update the UI with the user's message
      const updatedConversations = conversations.map(conv => {
        if (conv.id === activeConversationId) {
          return { ...conv, messages: [...conv.messages, userMessage] };
        }
        return conv;
      });
      setConversations(updatedConversations);
      setInput('');
      setIsLoading(true);

      try {
        // The history sent to the backend should include the new user message
        const currentHistory = updatedConversations.find(c => c.id === activeConversationId)?.messages || [];

        // Normalize the history for the backend API, which expects a `text` property.
        const apiHistory = currentHistory.map(msg => ({
          text: msg.text || msg.answer || '', // Ensure text is always a string
          sender: msg.sender,
        }));

        const response = await fetch('http://localhost:8000/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ history: apiHistory }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const botResponse = await response.json();

        // Add the bot's response to the conversation
        setConversations(prevConversations => {
          return prevConversations.map(conv => {
            if (conv.id === activeConversationId) {
              const newBotMessage = {
                sender: 'bot',
                timestamp: new Date(),
                answer: botResponse.answer,
                toolUse: botResponse.toolUse,
                plotlyGraph: botResponse.plotlyGraph,
                tableData: botResponse.tableData,
              };
              return {
                ...conv,
                messages: [...conv.messages, newBotMessage],
              };
            }
            return conv;
          });
        });

      } catch (error) {
        console.error("Failed to fetch from backend:", error);
        // Optionally, add an error message to the chat
        setConversations(prevConversations => {
            return prevConversations.map(conv => {
              if (conv.id === activeConversationId) {
                const errorMessage = {
                    sender: 'bot',
                    timestamp: new Date(),
                    answer: `Error: ${error.message}`,
                };
                return { ...conv, messages: [...conv.messages, errorMessage] };
              }
              return conv;
            });
          });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // [2. 핵심 기능 - 대화 이름 변경] Saves the new name for a conversation.
  const handleSaveName = (id) => {
    const updatedConversations = conversations.map(conv => {
      if (conv.id === id) {
        return { ...conv, name: editingName.replace(/\s+/g, '-').toLowerCase() };
      }
      return conv;
    });
    setConversations(updatedConversations);
    setEditingConversationId(null);
    setEditingName('');
  };

  // [2. 핵심 기능 - 대화 기록 다운로드] Creates and triggers a download for the chatlog.json file.
  const handleDownloadChatlog = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(conversations, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "chatlog.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  const activeConversation = conversations.find(conv => conv.id === activeConversationId);

  // == UI LAYOUT (see webclient.md section 3.1) ==
  // The main layout is composed of ServerBar, Sidebar, and ChatWindow.
  return (
    <div className="App">
      <ServerBar />
      <Sidebar 
        conversations={conversations}
        activeConversationId={activeConversationId}
        setActiveConversationId={setActiveConversationId}
        handleNewConversation={handleNewConversation}
        editingConversationId={editingConversationId}
        setEditingConversationId={setEditingConversationId}
        editingName={editingName}
        setEditingName={setEditingName}
        handleSaveName={handleSaveName}
        handleDownloadChatlog={handleDownloadChatlog}
      />
      <ChatWindow 
        activeConversation={activeConversation}
        input={input}
        setInput={setInput}
        handleSend={handleSend}
        isLoading={isLoading}
      />
    </div>
  );
}

export default App;