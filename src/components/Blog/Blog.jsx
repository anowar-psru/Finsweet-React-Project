import blog_img_1 from '../../assets/img/blog/blog_img_1.jpg'
import blog_img_2 from '../../assets/img/blog/blog_img_2.jpg'
import blog_img_3 from '../../assets/img/blog/blog_img_3.jpg'
import { HiArrowLongRight } from "react-icons/hi2"

const Blog = () => {
    return (
        <section className='pb-32'>
            <div className="container">
                <h2 data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1500" className="text-5xl leading-16 font-semibold mb-16">our blog</h2>
                <div data-aos="fade-up" data-aos-easing="linear" data-aos-duration="1500" className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8'>
                    <div>
                        <img className='w-full' src= {blog_img_1} alt="" />
                        <div className='pt-10'>
                            <h6>19 Jan 2022</h6>
                            <h3 className='text-2xl leading-9 font-medium py-4'>How one Webflow user grew his single person consultancy from $0-100K in 14 months</h3>
                            <p>See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract</p>
                            <a className='text-lg font-medium flex items-center gap-4 mt-8 hover:text-[#2405F2] transition duration-300' href="#"> Read More <HiArrowLongRight className='text-2xl' /></a>
                        </div>
                    </div>
                    <div>
                        <img className='w-full' src= {blog_img_2} alt="" />
                        <div className='pt-10'>
                            <h6>19 Jan 2022</h6>
                            <h3 className='text-2xl leading-9 font-medium py-4'>How one Webflow user grew his single person consultancy from $0-100K in 14 months</h3>
                            <p>See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract</p>
                            <a className='text-lg font-medium flex items-center gap-4 mt-8 hover:text-[#2405F2] transition duration-300' href="#"> Read More <HiArrowLongRight className='text-2xl' /></a>
                        </div>
                    </div>
                    <div>
                        <img className='w-full' src= {blog_img_3} alt="" />
                        <div className='pt-10'>
                            <h6>19 Jan 2022</h6>
                            <h3 className='text-2xl leading-9 font-medium py-4'>How one Webflow user grew his single person consultancy from $0-100K in 14 months</h3>
                            <p>See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract</p>
                            <a className='text-lg font-medium flex items-center gap-4 mt-8 hover:text-[#2405F2] transition duration-300' href="#"> Read More <HiArrowLongRight className='text-2xl' /></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Blog