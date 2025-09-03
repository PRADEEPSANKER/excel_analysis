import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE } from '../config';
import { useSelector, useDispatch } from 'react-redux';
import { addUpload, setUploads } from '../store/slices/uploadSlice';

export default function UploadPage(){
  const token = useSelector(s => s.auth.token);
  const [file,setFile] = useState(null);
  const dispatch = useDispatch();

  const submit = async e => {
    e.preventDefault();
    if (!file) return alert('Choose a file');
    const fd = new FormData(); fd.append('file', file);
    try {
      const res = await axios.post(`${API_BASE}/upload`, fd, {
        headers: { 'Content-Type': 'multipart/form-data', 'x-auth-token': token }
      });
      dispatch(addUpload(res.data.upload));
      alert('Uploaded and parsed');
    } catch (err) {
      alert(err.response?.data?.msg || 'Upload error');
    }
  };

  const fetchUploads = async () => {
    try {
      const res = await axios.get(`${API_BASE}/upload`, { headers: { 'x-auth-token': token } });
      dispatch(setUploads(res.data.uploads));
    } catch (err) { console.warn(err); }
  };

  return (
    <div className="card">
      <h3>Upload Excel (.xls/.xlsx)</h3>
      <form onSubmit={submit}>
        <input type="file" accept=".xls,.xlsx" onChange={e=>setFile(e.target.files[0])} />
        <button type="submit">Upload & Parse</button>
        <button type="button" onClick={fetchUploads} style={{marginLeft:8}}>Refresh History</button>
      </form>
    </div>
  );
}
