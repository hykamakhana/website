import {React,useEffect,useState} from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { connect } from 'react-redux';
//Components
import Header from './components/header';
import Footer from './components/footer';
import ScrollToTop from './components/scrollToTop';
// Screens
import Home from './screens/home';
import OurMakhanas from './screens/ourMakhanas';
import Testimonails from './screens/testimonails';
import AboutUs from './screens/Know More/aboutUs';
import Benefits from './screens/Know More/benefits';
import Recipes from './screens/Know More/recipes';
import ContactUs from './screens/contactUs';

function App() {

return (      
<div className="App">
<ScrollToTop/>
<Header/>
<Routes>
<Route exact path='/' element={<Home />} />
<Route exact path='/OurMakhanas' element={<OurMakhanas />} />
<Route exact path='/Testimonails' element={<Testimonails />} />
<Route exact path='/AboutUs' element={<AboutUs />} />
<Route exact path='/Benefits' element={<Benefits />} />
<Route exact path='/Recipes' element={<Recipes />} />
<Route exact path='/ContactUs' element={<ContactUs />} />
</Routes>
<Footer/>
</div>

  );
}



export default connect()(App);