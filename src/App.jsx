import React from 'react'
import Home from './pages/Home/Home'
import { Route, Routes } from 'react-router-dom'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import SellingList from './pages/SellingList/SellingList'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />}  />
      <Route path='/ProductDetails' element={<ProductDetails />} />
      <Route path='/myList' element={<SellingList/>}/>
    </Routes>
    
    </>
  )
}

export default App
