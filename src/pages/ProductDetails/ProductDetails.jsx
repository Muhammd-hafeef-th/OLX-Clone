import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { itemsContext } from '../../context/item';
import Navbar from '../../components/Navbar/Navbar';
import Login from '../../components/Modal/Login';
import Sell from '../../components/Modal/Sell';
import Footer from '../../components/Footer/Footer';

function ProductDetails() {
  const location = useLocation();
  const { item } = location.state || {};

  const [openModal, setModal] = useState(false);
  const [opemModalSell, setModalSell] = useState(false);

  const itemCtx = itemsContext();

  const toggleModal = () => setModal(!openModal);
  const toggleModalSell = () => setModalSell(!opemModalSell);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell} />
      <Login toggleModal={toggleModal} status={openModal} />

      <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 p-4 sm:p-6 md:p-10 lg:p-16 xl:p-24 w-full max-w-7xl mx-auto">
        
        <div className="border-2 w-full rounded-lg flex justify-center overflow-hidden h-72 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[32rem] bg-white">
          <img
            className="object-contain max-h-full"
            src={item?.imageUrl}
            alt={item?.trimmedTittle}
          />
        </div>

        <div className="flex flex-col relative w-full mt-4 md:mt-0">
          <p className="p-1 pl-0 text-xl sm:text-2xl font-bold">
            ₹{item?.trimmedPrice}
          </p>
          <p className="p-1 pl-0 text-sm sm:text-base">{item?.trimmedCategory}</p>
          <p className="p-1 pl-0 text-lg sm:text-xl font-bold">
            {item?.trimmedTittle}
          </p>
          <p className="p-1 pl-0 text-sm sm:text-base break-words overflow-hidden">
            {item?.trimmedDescription}
          </p>

          <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 md:mt-auto">
            <p className="p-1 pl-0 font-bold text-sm sm:text-base">
              Seller: {item?.userName}
            </p>
            <p className="p-1 pl-0 text-xs sm:text-sm text-gray-600">
              {item?.createdAt}
            </p>
          </div>
        </div>
      </div>

      <Sell
        setItems={itemCtx.setItems}
        toggleModalSell={toggleModalSell}
        status={opemModalSell}
      />
      <Footer />
    </div>
  )
}

export default ProductDetails
