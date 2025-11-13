import feature_icon_1 from '../../assets/img/feature/feature_icon_1.png'
import feature_icon_2 from '../../assets/img/feature/feature_icon_2.png'
import feature_icon_3 from '../../assets/img/feature/feature_icon_3.png'
import feature_icon_4 from '../../assets/img/feature/feature_icon_4.png'
import feature_icon_5 from '../../assets/img/feature/feature_icon_5.png'
import feature_icon_6 from '../../assets/img/feature/feature_icon_6.png'
const Feature = () => {
    return (
        <>
            <section className='bg-[#F4F6FC] py-32'>
                <div className="container">
                    <div data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1500" className='w-full px-10 lg:px-0 md:w-[630px] mx-auto md:text-center'>
                        <p>Features</p>
                        <h2 className="text-2xl sm:text-5xl sm:leading-16 font-semibold">Design that solves problems, one product at a time</h2>
                    </div>
                    <div data-aos="fade-up" data-aos-easing="linear" data-aos-duration="1500" className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
                        <div className='bg-white pt-14.5 pb-12 pl-12 pr-9'>
                            <img src= {feature_icon_1} alt="" />
                            <h3 className='text-2xl leading-9 font-medium pt-5.5 pb-3 hover:text-[#2405F2]'><a href="#">Uses Client First</a></h3>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                        </div>
                        <div className='bg-white pt-14.5 pb-12 pl-12 pr-9'>
                            <img src= {feature_icon_2} alt="" />
                            <h3 className='text-2xl leading-9 font-medium pt-5.5 pb-3 hover:text-[#2405F2]'><a href="#">Two Free Revision Round</a></h3>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                        </div>
                        <div className='bg-white pt-14.5 pb-12 pl-12 pr-9'>
                            <img src= {feature_icon_3} alt="" />
                            <h3 className='text-2xl leading-9 font-medium pt-5.5 pb-3 hover:text-[#2405F2]'><a href="#">Template Customization</a></h3>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                        </div>
                        <div className='bg-white pt-14.5 pb-12 pl-12 pr-9'>
                            <img src= {feature_icon_4} alt="" />
                            <h3 className='text-2xl leading-9 font-medium pt-5.5 pb-3 hover:text-[#2405F2]'><a href="#">24/7 Support</a></h3>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                        </div>
                        <div className='bg-white pt-14.5 pb-12 pl-12 pr-9'>
                            <img src= {feature_icon_5} alt="" />
                            <h3 className='text-2xl leading-9 font-medium pt-5.5 pb-3 hover:text-[#2405F2]'><a href="#">Quick Delivery</a></h3>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                        </div>
                        <div className='bg-white pt-14.5 pb-12 pl-12 pr-9'>
                            <img src= {feature_icon_6} alt="" />
                            <h3 className='text-2xl leading-9 font-medium pt-5.5 pb-3 hover:text-[#2405F2]'><a href="#">Hands-on approach</a></h3>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Feature