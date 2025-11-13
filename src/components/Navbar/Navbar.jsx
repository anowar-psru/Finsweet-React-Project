import { useEffect, useState } from 'react';
import headerLogo from '../../assets/img/logo/header_logo.png'
import { FiMenu } from "react-icons/fi";
import { LiaTimesSolid } from "react-icons/lia";
import { FaFacebook } from "react-icons/fa6"
import { FaTwitter } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaLinkedin } from "react-icons/fa"
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [showMenu, setShowMenu] = useState(false)
    const [isSticky, setIsSticky] = useState(false)
    const toggleMenu = () => {
        if(!isMenuOpen){
            setShowMenu(true)
            setTimeout(() => setIsMenuOpen(true), 20)
        } else{
            setIsMenuOpen(false)
            setTimeout(() => setShowMenu(false), 500)
        }
    }
    // Sticky Menu Handle 
    useEffect(() => {
        const handleSticky = () => {
            setIsSticky(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleSticky)
        return () => window.removeEventListener('scroll', handleSticky)
    })
    return (
        <>
            <header className= {`fixed w-full z-60 transition duration-300 ${isSticky ? 'bg-primary shadow-2xl py-8 top-0' : 'top-10 bg-transparent'}`} >
                <div className="container">
                    <nav className='flex items-center justify-between'>
                        <div className="w-full lg:w-2/12">
                            <a href="#"><img src= {headerLogo} alt="" /></a>
                        </div>
                        <div className='w-full lg:w-10/12 hidden lg:flex items-center justify-end'>
                            <div className="main-menu">
                                <ul className='flex items-center gap-8'>
                                    <li><a href="#">Home</a></li>
                                    <li><a href="#">About us</a></li>
                                    <li><a href="#">Features</a></li>
                                    <li><a href="#">Pricing</a></li>
                                    <li><a href="#">FAQ</a></li>
                                    <li><a href="#">Blog</a></li>
                                </ul>
                            </div>
                            <div className='ml-12'>
                                <a className='text-base text-white font-medium leading-7 border-2 border-[rgba(244,246,252,0.2)] px-12 py-4 rounded-full hover:bg-[#FCD980] hover:text-[#1B1C2B] transition duration-300' href="#">Contact us</a>
                            </div>
                        </div>
                        <div>
                            <button onClick={toggleMenu} className='text-white text-2xl lg:hidden cursor-pointer'>
                                {isMenuOpen ? <LiaTimesSolid /> : <FiMenu />}
                            </button>
                        </div>
                        {/* Mobile Menu Here */}
                        {showMenu && (
                            <div className= {`fixed  top-0 right-0 w-full h-screen bg-primary lg:hidden transform transition-all duration-500 ease-in-out 
                                ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`} >
                                <div className='flex items-center justify-between px-8 mt-10'>
                                    <div><a href="#"><img src= {headerLogo} alt="" /></a></div>
                                    <div onClick={toggleMenu} className='text-3xl text-white cursor-pointer'><LiaTimesSolid /></div>
                                </div>
                                <div className='flex flex-col items-center gap-5 mt-20'>
                                    <a className='text-xl text-[#BBBBCB] hover:text-white transition duration-300' href="#">Home</a>
                                    <a className='text-xl text-[#BBBBCB] hover:text-white transition duration-300' href="#">About us</a>
                                    <a className='text-xl text-[#BBBBCB] hover:text-white transition duration-300' href="#">Features</a>
                                    <a className='text-xl text-[#BBBBCB] hover:text-white transition duration-300' href="#">Pricing</a>
                                    <a className='text-xl text-[#BBBBCB] hover:text-white transition duration-300' href="#">FAQ</a>
                                    <a className='text-xl text-[#BBBBCB] hover:text-white transition duration-300' href="#">Blog</a>
                                </div>
                                <div className='mt-8 mx-8'>
                                    <button className='bg-white text-black text-xl rounded-xl w-full py-3 cursor-pointer'>Say Hello!</button>
                                </div>
                                <div className='mt-8 ml-8'>
                                    <div><a className='text-2xl text-white font-semibold inline-block mb-2' href="tel:01234567">(02) - 4567 -2125 </a></div>
                                    <div><a className='text-xl text-white' href="mailto:testing@gmail.com">testing@gmail.com</a></div>
                                </div>
                                <div className='flex gap-6 ml-8 mt-8'>
                                    <a href="#"><FaFacebook className='text-white text-lg' /></a>
                                    <a href="#"><FaTwitter className='text-white text-lg' /></a>
                                    <a href="#"><FaInstagram className='text-white text-lg' /></a>
                                    <a href="#"><FaLinkedin className='text-white text-lg' /></a>
                                </div>
                            </div>
                        )}
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Navbar