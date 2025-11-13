import contact_img from '../../assets/img/contact/contact_img.jpg'
import { HiArrowLongRight } from "react-icons/hi2"
const Contact = () => {
    return (
        <section className='pb-20'>
            <div className="container">
                <div className='flex flex-col xl:flex-row'>
                    <div className='w-full xl:w-1/2 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:bg-[rgba(28,30,83,0.50)] before:w-full before:z-10'>
                        <div>
                            <img className='w-full' src= {contact_img} alt="" />
                        </div>
                        <div data-aos="fade-right" data-aos-easing="linear" data-aos-duration="1500" className='absolute left-8 top-8 sm:left-[50%] sm:top-[50%] sm:translate-y-[-50%] sm:translate-x-[-50%] sm:w-[80%] xl:translate-y-0 xl:translate-x-0 xl:w-full xl:left-24 xl:top-24 xl:right-10 z-20'>
                            <h2  className='text-3xl sm:text-[54px] sm:leading-[74px] font-semibold text-white'>Building stellar websites for early startups</h2>
                            <p className='text-white font-medium mt-6 pr-10 xl:pr-40'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.</p>
                        </div>
                    </div>
                    <div className='w-full xl:w-1/2 bg-primary pb-8 px-8 pt-8 sm:px-20 xl:px-24 xl:pt-20'>
                        <form>
                            <h3 className='text-[32px] leading-12 text-white font-medium '>Sen inquiry</h3>
                            <p className='font-medium text-white pt-4 mb-10'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
                            <div>
                                <input className='text-[#F4F6FC] border-2 border-[rgba(255,255,255,0.15)] px-9 py-4  outline-0 w-full rounded-lg mb-4' type="text" name='text' placeholder='Your Name' />
                                <input className='text-[#F4F6FC] border-2 border-[rgba(255,255,255,0.15)] px-9 py-4  outline-0 w-full rounded-lg mb-4' type="email" name='email' placeholder='Email' />
                                <input className='text-[#F4F6FC] border-2 border-[rgba(255,255,255,0.15)] px-9 py-4  outline-0 w-full rounded-lg mb-4' type="text" name='text' placeholder='Paste your Figma design URL' />
                                <button className='w-full bg-[#FCD980] rounded-full py-4 font-secondary text-lg font-semibold cursor-pointer my-[30px]'>Send an Inquiry</button>
                                <div className='w-full flex items-center gap-4 justify-center'>
                                    <a className='text-lg font-medium text-white' href="#"> Get in touch with us</a>
                                    <HiArrowLongRight className='text-2xl text-white' />
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact