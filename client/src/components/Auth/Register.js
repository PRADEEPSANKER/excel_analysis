import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE } from '../../config';
import { useDispatch } from 'react-redux';
import { setAuth } from '../../store/slices/authSlice';

export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const dispatch = useDispatch();

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/auth/register`, { name, email, password });
      dispatch(setAuth(res.data));
    } catch (err) {
      alert(err.response?.data?.msg || 'Error');
    }
  };

  return (
    <div className="card">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
