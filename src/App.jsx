import React, { useEffect, useState } from 'react'
import { Route, Routes, useNavigate, Outlet } from 'react-router-dom'
import Layout from './Components/Layout';
import Login from './Components/Login'
import SignUp from './Components/SignUp'

function App() {

  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null
  }); 

  useEffect(() => {
    if(currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser])

  const handleAuthSubmit = data => {
    const user = {
      email: data.email,
      name: data.name || 'User',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name || 'User')}&background=random`
    }
    setCurrentUser(user);
    navigate('/', {replace: true})
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
    navigate('/login', {replace: true})
  }

  const ProtectedLayout = () => {
    <Layout user={currentUser} onLogout={handleLogout}>
      <Outlet></Outlet>
    </Layout>
  }

  return (
    <>
      {/* <div>
        <Navbar></Navbar>
      </div> */}
        <Routes>
          <Route path='/login' element={<div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
            <Login onSubmit={handleAuthSubmit} onSwitchMode={() => navigate('/signup')}></Login>
          </div>}></Route>

          <Route path='/signup' element={<div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
            <SignUp onSubmit={handleAuthSubmit} onSwitchMode={() => navigate('/login')}></SignUp>
          </div>}></Route>

          <Route path='/' element={<Layout></Layout>}></Route>
        </Routes>
    </>
  )
}

export default App
