import React, { useState } from 'react';
import { Chart, registerables } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
Chart.register(...registerables);

export default function ChartView({ upload, onClose }){
  const [xKey, setXKey] = useState(upload.headers[0] || '');
  const [yKey, setYKey] = useState(upload.headers[1] || '');
  const [type, setType] = useState('bar');

  const labels = upload.parsedData.map(r => r[xKey]);
  const dataVals = upload.parsedData.map(r => {
    const v = r[yKey];
    return typeof v === 'number' ? v : parseFloat(v) || 0;
  });

  const data = {
    labels,
    datasets: [{ label: yKey, data: dataVals }]
  };

  return (
    <div style={{marginTop:12}}>
      <div style={{display:'flex',gap:8}}>
        <select value={xKey} onChange={e=>setXKey(e.target.value)}>
          {upload.headers.map(h=> <option key={h} value={h}>{h}</option>)}
        </select>
        <select value={yKey} onChange={e=>setYKey(e.target.value)}>
          {upload.headers.map(h=> <option key={h} value={h}>{h}</option>)}
        </select>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="bar">Bar</option>
          <option value="line">Line</option>
          <option value="pie">Pie</option>
        </select>
        <button onClick={onClose}>Close</button>
      </div>
      <div style={{height:300, marginTop:12}}>
        {type==='bar' && <Bar data={data} />}
        {type==='line' && <Line data={data} />}
        {type==='pie' && <Pie data={data} />}
      </div>
    </div>
  );
}
