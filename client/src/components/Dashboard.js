import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import UploadPage from './UploadPage';
import { logout } from '../store/slices/authSlice';
import UploadList from './UploadList';

export default function Dashboard(){
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <strong>Welcome, </strong>{user?.name || user?.email}
        </div>
        <div>
          <button onClick={()=>dispatch(logout())}>Logout</button>
        </div>
      </div>
      <UploadPage />
      <UploadList />
    </div>
  );
}
