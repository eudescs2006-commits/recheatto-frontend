import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Order from './pages/Order'
import Confirmation from './pages/Confirmation'

export default function App(){
  return (
    <div className='min-h-screen bg-black text-white font-sans'>
      <header className='p-6 text-center'>
        <h1 className='text-4xl text-gold font-bold tracking-wider'>RECHEATTO Delivery</h1>
        <p className='text-sm text-gray-400'>Artesanal • Moderno • Urbano</p>
      </header>
      <main className='p-6'>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/order' element={<Order/>} />
          <Route path='/confirmation' element={<Confirmation/>} />
        </Routes>
      </main>
      <nav className='fixed bottom-6 left-6'>
        <Link to='/' className='mr-4'>Home</Link>
        <Link to='/order' className='mr-4'>Fazer pedido</Link>
      </nav>
    </div>
  )
}
