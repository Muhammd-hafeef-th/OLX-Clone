import React from 'react'
import { Link } from 'react-router-dom'
import favorite from '../../assets/favorite.svg'


function Card({ items, loading }) {
    if (loading) return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid mb-4"></div>
                <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>
            </div>
        </div>
    );
    return (
        <div className="px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-40 py-6 sm:py-8 min-h-screen">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#002f34] mb-4 sm:mb-6">
                Fresh recommendations
            </h1>

            <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5">
                {items.map((item) => {
                    return (
                        <Link
                            to={'/ProductDetails'}
                            state={{ item }}
                            key={item.id}
                            className="rounded-lg border border-gray-300 bg-gray-50 hover:shadow-lg transition duration-300 ease-in-out"
                        >
                            <div className="relative w-full h-72 sm:h-64 md:h-72 lg:h-80 rounded-lg overflow-hidden">

                                <div className="w-full flex justify-center items-center p-2 bg-white h-40 sm:h-36 md:h-40 lg:h-44 overflow-hidden">
                                    <img
                                        className="max-h-full object-contain"
                                        src={item.imageUrl || 'https://via.placeholder.com/150'}
                                        alt={item.trimmedTitle}
                                    />
                                </div>

                                <div className="details p-3 sm:p-4">
                                    <h1 className="font-bold text-base sm:text-lg md:text-xl text-[#002f34] truncate">
                                        ₹ {item.trimmedPrice}
                                    </h1>
                                    <p className="text-xs sm:text-sm text-gray-600 pt-1">
                                        {item.trimmedCategory}
                                    </p>
                                    <p className="text-sm sm:text-base md:text-lg pt-1 line-clamp-2">
                                        {item.trimmedTitle}
                                    </p>
                                </div>

                                <div className="absolute flex justify-center items-center p-2 bg-white rounded-full top-2 sm:top-3 right-2 sm:right-3 cursor-pointer shadow-md hover:shadow-lg transition">
                                    <img className="w-4 sm:w-5 md:w-6" src={favorite} alt="favorite" />
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </div>

    )
}

export default Card
