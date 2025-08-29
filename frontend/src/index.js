import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './index.css';
import Navbar from './Landing_page/Navbar';
import Footer from './Landing_page/Footer';
import Homepage from './Landing_page/home/HomePage';
import Signup from './Landing_page/signup/Signup'
import AboutPage from './Landing_page/about/AboutPage'
import ProductPage from './Landing_page/products/ProductPage'
import PricingPage from './Landing_page/pricing/PricingPage';
import SupportPage from './Landing_page/support/SupportPage'
import NotFound from './Landing_page/NotFound';
import LoginPage from './Landing_page/logipage/LoginPage'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/about' element={<AboutPage/>}/>
        <Route path='/product' element={<ProductPage/>}/>
        <Route path='/pricing' element={<PricingPage/>}/>
        <Route path='/support' element={<SupportPage/>}/>
        <Route path="*" element={<NotFound/>} />
      </Routes>
    <Footer/>
  </BrowserRouter>
);


