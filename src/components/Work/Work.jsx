import service_icon_1 from '../../assets/img/work/pointer_1.png'
import service_icon_2 from '../../assets/img/work/pointer_2.png'
import service_icon_3 from '../../assets/img/work/pointer_3.png'
import service_icon_4 from '../../assets/img/work/pointer_4.png'
import { HiArrowLongRight } from "react-icons/hi2";
const Work = () => {
    return (
        <>
            <section className="bg-[#F4F6FC] py-32">
                <div className="container">
                    <div className="flex flex-col lg:flex-row justify-between gap-10 xl:gap-40">
                        <div className="w-full lg:w-4/12" data-aos="fade-right" data-aos-easing="linear" data-aos-duration="1500">
                            <h2 className="text-5xl leading-16 font-semibold">How we work</h2>
                            <p className="py-4">Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit, sed do eiusmod tempor.</p>
                            <a className='text-[#2405F2] text-lg font-medium flex items-center gap-4' href="#">Get in touch with us <HiArrowLongRight className='text-2xl' /></a>
                        </div>
                        <div data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1500" className="w-full lg:w-8/12 pr-0 xl:pr-28">
                            <div className='flex flex-col sm:flex-row justify-between gap-10'>
                                <div className='w-full sm:w-1/2'>
                                    <img src= {service_icon_1} alt="" />
                                    <h3 className='text-[32px] leading-12 font-medium text-paragraph mt-4'>Strategy</h3>
                                    <p>Euismod faucibus turpis eu gravida <br /> mi. Pellentesque et velit aliquam .</p>
                                </div>
                                <div className='w-full sm:w-1/2'>
                                    <img src= {service_icon_2} alt="" />
                                    <h3 className='text-[32px] leading-12 font-medium text-paragraph mt-4'>Wireframing</h3>
                                    <p>Euismod faucibus turpis eu gravida <br /> mi. Pellentesque et velit aliquam .</p>
                                </div>
                            </div>
                            <div className='flex flex-col sm:flex-row justify-between gap-10 mt-12'>
                                <div className='w-full sm:w-1/2'>
                                    <img src= {service_icon_3} alt="" />
                                    <h3 className='text-[32px] leading-12 font-medium text-paragraph mt-4'>Design</h3>
                                    <p>Euismod faucibus turpis eu gravida <br /> mi. Pellentesque et velit aliquam .</p>
                                </div>
                                <div className='w-full sm:w-1/2'>
                                    <img src= {service_icon_4} alt="" />
                                    <h3 className='text-[32px] leading-12 font-medium text-paragraph mt-4'>Development</h3>
                                    <p>Euismod faucibus turpis eu gravida <br /> mi. Pellentesque et velit aliquam .</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Work