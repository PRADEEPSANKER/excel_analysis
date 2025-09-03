import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import uploadReducer from './slices/uploadSlice';

export default configureStore({
  reducer: {
    auth: authReducer,
    uploads: uploadReducer
  }
});
