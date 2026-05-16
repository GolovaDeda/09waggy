import { useState } from 'react'
import { Routes, Route } from 'react-router-dom' // <--- Импорт Routes и Route
import './App.css'

import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Products from './components/Products/Products.jsx'
import Email from './components/Email/Email.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import Footer from './components/Footer/Footer.jsx'
import Cart from './components/Cart/Cart.jsx' 
import Favorite from './components/Favorite/Favorite.jsx'

function App() {
  const [filterText, setFilterText] = useState('');

  return (
    <div className="app">
      <Header onSearch={setFilterText} />
   
      <Routes>
        
        <Route path="/" element={
          <>
            <Hero />
            <Products filterText={filterText} />
            <Email />
            <Gallery />
          </>
        } />
        
        
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
      
      <Footer />
    </div>
  )
}

export default App