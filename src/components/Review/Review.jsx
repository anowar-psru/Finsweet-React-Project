import author_img from '../../assets/img/review/author_img.jpg'

const Review = () => {
    return (
        <div className='bg-[rgba(244,246,252,0.50)] py-32'>
            <div className='container'>
                <div className='flex flex-col md:flex-row'>
                    <div data-aos="fade-right" data-aos-easing="linear" data-aos-duration="1500" className='w-full lg:w-4/12 pr-20'>
                        <h2 className='text-[38px] leading-14 font-semibold mb-4'>What our clients say about us</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                    </div>
                    <div data-aos="fade-left" data-aos-easing="linear" data-aos-duration="1500" className='w-full lg:w-8/12 mt-10 md:mt-0 sm:pr-20 md:pr-0'>
                        <h3 className='text-2xl lg:text-[32px] leading-8 lg:leading-12 font-medium pb-13'>"The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."</h3>
                        <div className='flex items-center gap-4'>
                            <div><img className='rounded-full' src= {author_img} alt="" /></div>
                            <div>
                                <h4 className='text-lg font-medium leading-8'>Jenny Wilson</h4>
                                <p>Vice President</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Review