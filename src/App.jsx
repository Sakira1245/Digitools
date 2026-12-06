import { Suspense, useState } from 'react';
import './App.css'
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Steps from './components/Steps/Steps';
import Pricing from './components/Pricing/Pricing';
import Workflow from './components/Workflow/Workflow';
import Footer from './components/Footer/Footer';
import Tools from './components/Tools/Tools';
import { ToastContainer, toast } from 'react-toastify';


// load data from api

const fetchProduct = async () => {
  const res = await fetch(`${import.meta.env.BASE_URL}data.json`);
  return res.json();
}

function App() {

  const productsPromise = fetchProduct();
  const [cart, setCart] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  return (
    <>
      <Navbar cart={cart}></Navbar>
      <Hero></Hero>
      <Stats></Stats>
      <Suspense fallback={<span className="loading loading-spinner loading-md"></span>
      }>
        <Tools productsPromise={productsPromise} setCart={setCart} totalPrice={totalPrice} setTotalPrice={setTotalPrice}></Tools>
      </Suspense>
      <Steps></Steps>
      <Pricing></Pricing>
      <Workflow></Workflow>
      <Footer></Footer>
      <ToastContainer />
    </>
  )
}

export default App
