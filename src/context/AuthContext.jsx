import { createContext, useContext, useState, useEffect } from 'react'
import { apiPost } from '../api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  const normalizeRole = (role, email) => {
    const normalized = (role || 'student').toString().toLowerCase()
    if (normalized === 'admin' && email === 'admin@gmail.com') return 'admin'
    if (normalized === 'doctor') return 'doctor'
    return 'student'
  }

  useEffect(() => {
    // Initialize demo doctors if they don't exist
    const existingDoctors = localStorage.getItem('healthsupport_doctors')
    if (!existingDoctors) {
      const demoDoctors = [
        {
          id: 1,
          name: 'Dr. Sarah Johnson',
          email: 'dr.sarah@gmail.com',
          password: 'docpass123',
          specialization: 'Anxiety & Depression',
          active: true,
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          name: 'Dr. Michael Chen',
          email: 'dr.michael@gmail.com',
          password: 'docpass123',
          specialization: 'PTSD & Trauma',
          active: true,
          createdAt: new Date().toISOString(),
        },
        {
          id: 3,
          name: 'Dr. Emily Rodriguez',
          email: 'dr.emily@gmail.com',
          password: 'docpass123',
          specialization: 'Academic Stress',
          active: true,
          createdAt: new Date().toISOString(),
        },
      ]
      localStorage.setItem('healthsupport_doctors', JSON.stringify(demoDoctors))
    }

    const savedUser = localStorage.getItem('healthsupport_user')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        if (parsedUser && parsedUser.email) {
          setUser({ ...parsedUser, role: normalizeRole(parsedUser.role, parsedUser.email) })
        } else {
          localStorage.removeItem('healthsupport_user')
        }
      } catch (error) {
        localStorage.removeItem('healthsupport_user')
      }
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (user) {
      localStorage.setItem('healthsupport_user', JSON.stringify({
        ...user,
        role: normalizeRole(user.role, user.email),
      }))
    } else {
      localStorage.removeItem('healthsupport_user')
    }
  }, [user])

  const signup = async (userData) => {
    try {
      const response = await apiPost('/auth/register', {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role || 'STUDENT'
      });
      // Try to auto-login
      const userObject = {
        name: response.name,
        email: response.email,
        role: response.role,
        createdAt: response.createdAt || new Date().toISOString(),
      };
      
      const loginPayload = { email: userData.email, password: userData.password };
      try {
        const loginResponse = await apiPost('/auth/login', loginPayload);
        if (loginResponse.token) {
          localStorage.setItem('healthsupport_token', loginResponse.token);
          setUser(userObject);
        }
      } catch (e) {
        console.error("Login after register failed", e);
      }
      return userObject;
    } catch (err) {
      throw new Error(err.message || 'Error occurred during registration');
    }
  }

  const login = async (email, password, role = 'student') => {
    try {
      const response = await apiPost('/auth/login', { email, password });
      
      if (response.token) {
        localStorage.setItem('healthsupport_token', response.token);
        
        const userObject = {
          email: email,
          role: response.role ? response.role.toLowerCase() : normalizeRole(role, email),
          loginTime: new Date().toISOString(),
        }
        setUser(userObject);
        return userObject;
      }
    } catch (err) {
      throw new Error(err.message || 'Invalid email or password');
    }
  }

  const logout = () => {
    localStorage.removeItem('healthsupport_token');
    setUser(null);
  }

  const createDoctorAccount = (doctorData) => {
    const doctors = JSON.parse(localStorage.getItem('healthsupport_doctors') || '[]')
    
    // Validate email format: dr.<name>@gmail.com
    if (!doctorData.email.startsWith('dr.') || !doctorData.email.endsWith('@gmail.com')) {
      throw new Error('Doctor email must follow format: dr.<name>@gmail.com')
    }

    if (doctors.some(doc => doc.email === doctorData.email)) {
      throw new Error('Doctor email already exists')
    }

    const newDoctor = {
      id: Date.now(),
      name: doctorData.name,
      email: doctorData.email,
      password: doctorData.password,
      specialization: doctorData.specialization,
      active: true,
      createdAt: new Date().toISOString(),
    }

    doctors.push(newDoctor)
    localStorage.setItem('healthsupport_doctors', JSON.stringify(doctors))
    return newDoctor
  }

  const getDoctors = () => {
    return JSON.parse(localStorage.getItem('healthsupport_doctors') || '[]')
  }

  const toggleDoctorStatus = (doctorId, active) => {
    const doctors = JSON.parse(localStorage.getItem('healthsupport_doctors') || '[]')
    const updatedDoctors = doctors.map(doc =>
      doc.id === doctorId ? { ...doc, active } : doc
    )
    localStorage.setItem('healthsupport_doctors', JSON.stringify(updatedDoctors))
    return updatedDoctors
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      signup, 
      login, 
      logout,
      createDoctorAccount,
      getDoctors,
      toggleDoctorStatus
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

