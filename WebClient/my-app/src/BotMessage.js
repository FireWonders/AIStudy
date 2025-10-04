import React from 'react';
import './BotMessage.css';
import PlotlyChart from './PlotlyChart';
import DataTable from './DataTable'; // Import the new component

function BotMessage({ thinking, toolUse, answer, plotlyGraph, tableData }) {
  // This component renders sections for thinking, tool use, and the final answer.
  
  let toolDisplayName = 'Tool'; // Default name
  if (toolUse) {
    // Extracts the tool name (e.g., "calculator") from the string "Tool: calculator\n..."
    const match = toolUse.match(/Tool: (\w+)/);
    if (match && match[1]) {
      // Capitalize the first letter for display: "calculator" -> "Calculator"
      const toolName = match[1];
      toolDisplayName = toolName.charAt(0).toUpperCase() + toolName.slice(1);
    }
  }

  return (
    <div className="bot-message-container">


      {/* The 'thinking' section, displayed if the `thinking` prop exists. */}
      {thinking && (
        <details className="bot-message-section">
          <summary>Thinking...</summary>
          <div className="section-content">
            <pre>{thinking}</pre>
          </div>
        </details>
      )}
      {/* The 'toolUse' section, displayed if the `toolUse` prop exists. */}
      {toolUse && (
        <details className="bot-message-section">
          <summary>Tool Use : {toolDisplayName}</summary>
          <div className="section-content">
            <pre><code>{toolUse}</code></pre>
          </div>
        </details>
      )}
      {/* The final 'answer' section, which can contain text, a graph, or a table. */}
      {(answer || plotlyGraph || tableData) && (
        <div className="bot-message-section answer-section">
            <div className="section-content">
                {answer && (
                  <div
                    className="answer-text"
                    style={{ color: '#dcddde', display: 'block', fontSize: '16px' }}
                  >
                    {answer}
                  </div>
                )}
                {plotlyGraph && (
                  <div className="media-container">
                    <PlotlyChart graph={plotlyGraph} />
                  </div>
                )}
                {tableData && (
                  <div className="media-container">
                    <DataTable data={tableData} />
                  </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
}

export default BotMessage;
