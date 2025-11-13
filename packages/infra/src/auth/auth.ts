import { create } from 'zustand'

import { AuthState } from './auth.types'

const initialState = {
  jwtToken: undefined,
  userId: undefined,
  email: undefined,
  password: undefined,
}

export const useAuthStore = create<AuthState>((set, get) => ({
  ...initialState,
}))

export const signIn = async () => {
  useAuthStore.setState((state) => ({
    ...state,
    email: 'test@test.com',
    jwtToken: 'blabla',
    userId: '1234567890',
    password: 'test',
  }))
}

export const signOut = async () => {
  useAuthStore.setState({ ...initialState })
}
