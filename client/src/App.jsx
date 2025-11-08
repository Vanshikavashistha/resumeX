import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Layout from './pages/Layout.jsx'
import ResumeBuilder from './pages/ResumeBuilder.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Preview from './pages/Preview.jsx'
import { LogIn } from 'lucide-react'
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'
import SignInPage from './auth/SignIn.jsx'
import SignUpPage from './auth/SignUp.jsx'

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path='/' element={<Home />} />
      <Route path='/sign-in' element={<SignInPage />} />
      <Route path='/sign-up' element={<SignUpPage />} />
      <Route path='/view/:resumeId' element={<Preview />} />

      {/* Protected routes */}
      <Route
        path='/app/*'
        element={
          <div>
            <SignedIn>
              <Layout />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </div>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path='builder/:resumeId' element={<ResumeBuilder />} />
      </Route>

      {/* Temporary login placeholder */}
      <Route path='/login' element={<LogIn />} />
    </Routes>
  )
}

export default App
