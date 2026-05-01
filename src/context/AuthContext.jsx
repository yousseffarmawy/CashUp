import React, { createContext, useState } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = async (email, password) => {
    setIsLoading(true)
    try {
      // Simulated login
      await new Promise(resolve => setTimeout(resolve, 1500))
      setUser({ email, name: email.split('@')[0] })
      localStorage.setItem('user', JSON.stringify({ email, name: email.split('@')[0] }))
      return true
    } catch (error) {
      console.error('Login failed:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const subscribe = async (plan) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUser(prev => ({ ...prev, subscription: plan }))
      return true
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, subscribe }}>
      {children}
    </AuthContext.Provider>
  )
}
