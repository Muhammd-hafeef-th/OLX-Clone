import React, { useEffect, useState } from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import Login from '../../components/Modal/Login';
import Sell from '../../components/Modal/Sell';
import Card from '../../components/Card/Card';
import { itemsContext } from '../../context/item';
import { fetchFromFireStore } from '../../firebase';
import Footer from '../../components/Footer/Footer';


const Home = () => {
    const [openModal,setModal]=useState(false);
    const [openModalSell,setSellModal]=useState(false);
    const toggleModal=()=>{
        setModal(!openModal)
    }
    const toggleModalSell=()=>{
        setSellModal(!openModalSell);
    }

    const itemsCtx=itemsContext();
    const loading=itemsCtx.loading;

    useEffect(()=>{
      const getItems=async ()=>{
        const data= await fetchFromFireStore();
        itemsCtx?.setItems(data)
      }
      getItems();
    },[])
    
    useEffect(()=>{
      console.log('updated items:',itemsCtx.items);
    },[itemsCtx.items])

  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
      <Login toggleModal={toggleModal}   status={openModal}/>
      <Sell setItems={(itemsCtx).setItems}  toggleModalSell={toggleModalSell} status={openModalSell} />
      <Card items={(itemsCtx).items||[]} loading={loading} />
      <Footer />
    </div>
  )
}

export default Home
