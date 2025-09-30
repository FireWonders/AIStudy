import React from 'react';
import { FaHome } from 'react-icons/fa';
import './ServerBar.css';

// [3.2. Server Bar] A narrow vertical bar on the far left, similar to Discord's server list.
function ServerBar() {
  return (
    <div className="server-bar">
      {/* A single home icon representing the main server/context */}
      <div className="server-icon active">
        <FaHome size={28} />
      </div>
      {/* More server icons could be added here */}
    </div>
  );
}

export default ServerBar;
