import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { act } from 'react'

interface AuthState {
  user: unknown | null
  token: string | null
  userId: string | null
}

const initialState: AuthState = {
  user: (() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })(),
  token: localStorage.getItem('token') || null,
  userId: localStorage.getItem('userId') || null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action,
    ) => {
        state.user = action.payload.user 
        state.token = action.payload.token 
        state.userId = action.payload.user.sub

        localStorage.setItem('token',action.payload.token);
        localStorage.setItem('user',JSON.stringify(action.payload.user));
        localStorage.setItem('userId',action.payload.user.sub);
      
    },
    logout: (state) => {
        state.user = null
        state.token = null
        state.userId = null

        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('userId');
    },
    
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer