import React from 'react';
import { useSelector } from 'react-redux';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard';

export default function App(){
  const auth = useSelector(s => s.auth);
  return (
    <div className="container">
      <h1>Excel Analytics Platform</h1>
      {!auth.user ? (
        <div style={{display:'flex',gap:20}}>
          <div style={{flex:1}}><Login /></div>
          <div style={{flex:1}}><Register /></div>
        </div>
      ) : <Dashboard />}
    </div>
  );
}
