import bannerImg from '../../assets/img/banner/banner_img.png'
import { HiArrowLongRight } from "react-icons/hi2";
const Banner = () => {
    return (
        <>
            <section className="bg-primary pb-32 pt-42">
                <div className="container">
                    <div className="banner-content flex flex-col lg:flex-row lg:items-center gap-15">
                        <div className="w-full lg:w-1/2">
                            <h1 data-aos="fade-right" data-aos-easing="linear" data-aos-duration="1500" className='text-3xl sm:text-[54px] leading-12 sm:leading-[74px] font-semibold text-white'>Building stellar <br className='lg:hidden'/> websites for early <br className='lg:hidden'/> startups</h1>
                            <p data-aos="fade-left" data-aos-easing="linear" data-aos-duration="1500" className='text-white pr-10 pt-6 pb-12'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br className='hidden sm:block lg:hidden' /> eiusmod tempor incididunt.</p>
                            <div className="banner-btn mt-2 pb-4 flex flex-col sm:flex-row lg:items-end gap-10">
                                <a className='w-[230px] text-lg font-semibold leading-8 px-14 py-4 rounded-full font-secondary text-[#1B1C2B] bg-[#FCD980]' href="#">View our work</a>
                                <a className='text-white flex items-center gap-4' href="#">View Pricing <HiArrowLongRight className='text-2xl' /></a>
                            </div>
                        </div>
                        <div data-aos="fade-left" data-aos-easing="linear" data-aos-duration="1500" className="w-full lg:w-1/2">
                            <img src= {bannerImg} alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Banner