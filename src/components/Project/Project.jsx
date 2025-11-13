import project_img_1 from '../../assets/img/project/project_img_1.png'
import project_img_2 from '../../assets/img/project/project_img_2.png'
import project_img_3 from '../../assets/img/project/project_img_3.png'
import { HiArrowLongRight } from "react-icons/hi2"
const Project = () => {
    return (
        <div>
            <section className="py-32">
                <div className="container">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-16">
                        <div><h2 data-aos="fade-right" data-aos-easing="linear" data-aos-duration="1500" className="text-5xl leading-16 font-semibold">View our projects</h2></div>
                        <div data-aos="fade-left" data-aos-easing="linear" data-aos-duration="1500" className='mt-8 sm:mt-0'>
                            <a className='text-lg font-medium flex items-center gap-4 hover:text-[#2405F2] transition duration-300' href="#"> View More <HiArrowLongRight className='text-2xl' /></a>
                        </div>
                    </div>
                    <div className='flex flex-col lg:flex-row gap-8'>
                        <div className="w-full lg:w-8/12 relative group overflow-x-hidden cursor-pointer">
                            <img data-aos="fade-right" data-aos-easing="linear" data-aos-duration="1500" className='w-full h-full' src= {project_img_1} alt="" />
                            <div className='w-full lg:w-1/2 bg-[linear-gradient(to_top,rgba(28,30,83,1),rgba(28,30,83,0.42))] p-5 lg:pt-[312px] lg:pb-[76px] lg:pl-12 lg:pr-9 absolute top-0 -left-full h-full z-1 group-hover:left-0 transition-all duration-500'>
                                <h3 className='text-xl lg:text-2xl leading-9 font-semibold text-white'>Workhub office Webflow Webflow Design</h3>
                                <p className='text-white pt-2 lg:pt-4 pb-4 lg:pb-10'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga </p>
                                <a className='text-[#FCD980] text-lg font-medium flex items-center gap-4' href="#"> View Project <HiArrowLongRight className='text-2xl' /></a>
                            </div>
                        </div>
                        <div className='w-full lg:w-4/12 '>
                            <div className="w-full relative group overflow-x-hidden cursor-pointer">
                                <img data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1500" className='w-full' src= {project_img_2} alt="" />
                                <div className='w-full h-full bg-[linear-gradient(to_top,rgba(28,30,83,1),rgba(28,30,83,0.42))] py-15 px-5 lg:pt-[129px] lg:pb-[45px] lg:pl-14 lg:pr-[137px] absolute top-0 -left-full z-1 group-hover:left-0 transition-all duration-500'>
                                    <h3 className='text-xl lg:text-2xl leading-9 font-semibold text-white pb-2.5'>Unisaas Website Design</h3>
                                    <a className='text-[#FCD980] text-lg font-medium flex items-center gap-4' href="#"> View Portfolio <HiArrowLongRight className='text-2xl' /></a>
                                </div>
                            </div>
                            <div className="w-full relative group overflow-x-hidden mt-8 cursor-pointer">
                                <img data-aos="fade-up" data-aos-easing="linear" data-aos-duration="1500" className='w-full' src= {project_img_3} alt="" />
                                <div className='w-full h-full bg-[linear-gradient(to_top,rgba(28,30,83,1),rgba(28,30,83,0.42))] py-15 px-5 lg:pt-[129px] lg:pb-[45px] lg:pl-14 lg:pr-[137px] absolute top-0 -left-full z-1 group-hover:left-0 transition-all duration-500'>
                                    <h3 className='text-xl lg:text-2xl leading-9 font-semibold text-white pb-2.5'>Unisaas Website Design</h3>
                                    <a className='text-[#FCD980] text-lg font-medium flex items-center gap-4' href="#"> View Portfolio <HiArrowLongRight className='text-2xl' /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Project