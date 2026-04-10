import React from 'react'
import Navbar from './Navbar'

const Layout = ({onLogout, user}) => {

  return (
    <div className='min-h-screen bg-gray-50'>
      <Navbar user={user} onLogout={onLogout}></Navbar>
      
    </div>
  )
}

export default Layout
