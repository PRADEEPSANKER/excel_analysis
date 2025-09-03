import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ChartView from './charts/ChartView';

export default function UploadList(){
  const uploads = useSelector(s => s.uploads.list || []);
  const [selected, setSelected] = useState(null);

  return (
    <div className="card">
      <h3>Upload History</h3>
      {uploads.length === 0 && <div>No uploads yet</div>}
      {uploads.map(u => (
        <div key={u._id} style={{borderTop:'1px solid #eee',paddingTop:8,marginTop:8}}>
          <div><strong>{u.originalName}</strong> — {u.rowsCount} rows</div>
          <div style={{fontSize:13,color:'#666'}}>{u.headers.join(', ')}</div>
          <div style={{marginTop:8}}>
            <button onClick={()=>setSelected(u)}>Open</button>
          </div>
        </div>
      ))}
      {selected && <ChartView upload={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}
