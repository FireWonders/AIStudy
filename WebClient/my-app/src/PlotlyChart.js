import React from 'react';
import Plot from 'react-plotly.js';

function PlotlyChart({ graph }) {
  if (!graph || !graph.data || !graph.layout) {
    return <div>Invalid graph data provided.</div>;
  }

  return (
    <Plot
      data={graph.data}
      layout={{
        ...graph.layout,
        paper_bgcolor: 'rgba(0,0,0,0)', // Transparent background
        plot_bgcolor: 'rgba(0,0,0,0)',  // Transparent background
        font: {
          color: '#fff' // White font color for text
        },
        xaxis: {
          ...graph.layout?.xaxis,
          gridcolor: '#444', // Darker grid lines
        },
        yaxis: {
          ...graph.layout?.yaxis,
          gridcolor: '#444', // Darker grid lines
        }
      }}
      useResizeHandler={true}
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

export default PlotlyChart;
