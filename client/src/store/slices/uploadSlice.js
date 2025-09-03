import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'uploads',
  initialState: { list: [] },
  reducers:{
    setUploads(state, action){ state.list = action.payload; },
    addUpload(state, action){ state.list.unshift(action.payload); }
  }
});

export const { setUploads, addUpload } = slice.actions;
export default slice.reducer;
