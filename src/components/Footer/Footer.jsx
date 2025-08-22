import React from "react";
import olx1 from "../../assets/olx footer1.svg";
import olx2 from "../../assets/olxfooter2.svg";
import olx3 from "../../assets/olx footer3.svg";
import olx4 from "../../assets/olx footer4.svg";
import olx5 from "../../assets/olx footer5.svg";
import olx6 from "../../assets/olx footer 6.svg";
import insta from "../../assets/olxins.svg";
import facebook from "../../assets/olxfac.svg";
import youtube from "../../assets/olxyou.svg";
import x from "../../assets/olxx.svg";
import playstore from "../../assets/olx googlepy.webp";
import appstore from "../../assets/olx app.webp";

const Footer = () => {
    return (
        <>
            <div className="bg-gray-100 text-gray-800 py-8 px-4 xs:px-6 sm:px-8 md:px-10 xl:px-16 font-sans">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-8">
                        
                        <div>
                            <h3 className="text-base sm:text-lg font-bold mb-4 text-gray-900 hover:text-[#002f34] transition-colors">
                                POPULAR LOCATIONS
                            </h3>
                            <div className="mb-6">
                                <h4 className="font-semibold mb-2 text-gray-700">Kolkata</h4>
                                <ul className="space-y-1 text-sm">
                                    <li className="hover:text-[#002f34] cursor-pointer">Mumbai</li>
                                    <li className="hover:text-[#002f34] cursor-pointer">Chennai</li>
                                    <li className="hover:text-[#002f34] cursor-pointer">Pune</li>
                                </ul>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-base sm:text-lg font-bold mb-4 text-gray-900 hover:text-[#002f34] transition-colors">
                                TRENDING LOCATIONS
                            </h3>
                            <ul className="space-y-1 text-sm">
                                <li className="hover:text-[#002f34] cursor-pointer">Bhubaneshwar</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Hyderabad</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Chandigarh</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Nashik</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-base sm:text-lg font-bold mb-4 text-gray-900 hover:text-[#002f34] transition-colors">
                                ABOUT US
                            </h3>
                            <ul className="space-y-1 text-sm">
                                <li className="hover:text-[#002f34] cursor-pointer">Tech@OLX</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Careers</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-base sm:text-lg font-bold mb-4 text-gray-900 hover:text-[#002f34] transition-colors">
                                OLX
                            </h3>
                            <ul className="space-y-1 text-sm">
                                <li className="hover:text-[#002f34] cursor-pointer">Blog</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Help</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Sitemap</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Legal & Privacy</li>
                                <li className="hover:text-[#002f34] cursor-pointer">Vulnerability Disclosure</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-base sm:text-lg font-bold mb-4 text-gray-900 hover:text-[#002f34] transition-colors">
                                FOLLOW US
                            </h3>
                            <div className="flex flex-wrap gap-3 mb-6">
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#002f34] transition">
                                    <img src={facebook} alt="Facebook" className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#002f34] transition">
                                    <img src={insta} alt="Instagram" className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#002f34] transition">
                                    <img src={youtube} alt="YouTube" className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#002f34] transition">
                                    <img src={x} alt="X" className="w-5 h-5" />
                                </a>
                            </div>
                            <div className="space-y-2">
                                <a href="#"><img src={playstore} alt="Play Store" className="w-28 sm:w-32" /></a>
                                <a href="#"><img src={appstore} alt="App Store" className="w-28 sm:w-32" /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-300"></div>

            <footer className="bg-[#004B8D] text-white py-8">
                <div className="max-w-7xl mx-auto px-4 xs:px-6 sm:px-8 md:px-10 xl:px-16">

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-20 xl:gap-52">
                        <div className="flex items-center space-x-6">
                            <img src={olx1} alt="CarTradeTech" className="h-10 sm:h-12" />
                            <div className="hidden md:block h-10 sm:h-12 w-px bg-white"></div>
                        </div>

                        <div className="flex flex-wrap justify-center md:justify-start gap-6 sm:gap-10 md:gap-12">
                            <img src={olx2} alt="olx" className="h-8 sm:h-10" />
                            <img src={olx3} alt="carwale" className="h-8 sm:h-10" />
                            <img src={olx4} alt="bikewale" className="h-8 sm:h-10" />
                            <img src={olx5} alt="cartrade" className="h-8 sm:h-10" />
                            <img src={olx6} alt="mobility" className="h-8 sm:h-10" />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-xs sm:text-sm">
                        <div className="flex space-x-2 mb-2 md:mb-0">
                            <a href="#" className="hover:underline">Help</a>
                            <span>-</span>
                            <a href="#" className="hover:underline">Sitemap</a>
                        </div>
                        <div className="text-center md:text-right">All rights reserved © 2006-2025 OLX</div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
