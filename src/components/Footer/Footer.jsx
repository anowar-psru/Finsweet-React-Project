import footer_img from '../../assets/img/logo/header_logo.png'
import { FaFacebook } from "react-icons/fa6"
import { FaTwitter } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaLinkedin } from "react-icons/fa"
const Footer = () => {
    return (
        <section>
            <div className='bg-primary pt-25'>
                <div className="container">
                    <div className='flex flex-col md:flex-row gap-10 lg:gap-[142px]'>
                        <div className='flex flex-col'>
                            <div className='w-full lg:w-[400px] pb-10 lg:pb-21'>
                                <img src= {footer_img} alt="" />
                                <p className='text-white pt-5'>We are always open to discuss your project and improve your online presence.</p>
                            </div>
                            <div data-aos="fade-up" data-aos-easing="linear" data-aos-duration="1500" className='w-full lg:w-[520px] bg-[#FCD980] py-4 pl-9 flex flex-col lg:flex-row gap-7.5'>
                                <div>
                                    <h4 className='text-lg font-medium'>Email me at</h4>
                                    <a href="mailto:contact@website.com">contact@website.com</a>
                                </div>
                                <div>
                                    <h4 className='text-lg font-medium'>Call us</h4>
                                    <a href="tel:">0927 6277 28525</a>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-[400px] pb-10 md:pb-0'>
                            <h2 className='text-5xl leading-16 text-white font-semibold'>Lets Talk!</h2>
                            <p className='text-white  pt-3 pb-7'>We are always open to discuss your project, improve your online presence and help with your UX/UI design challenges.</p>
                            <div className='flex gap-6'>
                                <a href="#"><FaFacebook className='text-white text-lg' /></a>
                                <a href="#"><FaTwitter className='text-white text-lg' /></a>
                                <a href="#"><FaInstagram className='text-white text-lg' /></a>
                                <a href="#"><FaLinkedin className='text-white text-lg' /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className="container">
                    <div className='py-8 flex flex-col md:flex-row justify-between'>
                        <div className='mb-6 md:mb-0'>
                            <p>Copyright 2022, <a href="#">Finsweet.com</a></p>
                        </div>
                        <div className='flex flex-col sm:flex-row sm:gap-8 mt:mt-0'>
                            <a className='hover:text-[#2405F2] transition duration-300' href="#">Home</a>
                            <a className='hover:text-[#2405F2] transition duration-300' href="#">About us</a>
                            <a className='hover:text-[#2405F2] transition duration-300' href="#">Features</a>
                            <a className='hover:text-[#2405F2] transition duration-300' href="#">Pricing</a>
                            <a className='hover:text-[#2405F2] transition duration-300' href="#">FAQ</a>
                            <a className='hover:text-[#2405F2] transition duration-300' href="#">Blog</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer