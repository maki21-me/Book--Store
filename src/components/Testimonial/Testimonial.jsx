import React from 'react'
 import Slider from 'react-slick'
 import bill from '../../assets/Images/bill.jpeg'
 import oprah from '../../assets/Images/ophr.jpeg'
 import jk from '../../assets/Images/jk.jpeg'

const testimonialData = [
  {
    id: 1,
    name: "Bill Gates",
    text: "This platform makes discovering books effortless. I found rare titles that truly expanded my thinking.",
    img: bill,
  },
  {
    id: 2,
    name: "Oprah Winfrey",
    text: "I love the curated recommendations! Every book I explored here has inspired and uplifted me.",
    img: oprah,

  },
  {
    id: 3,
    name: "J.K. Rowling",
    text: "A wonderful service for book lovers. The website is user-friendly and the selection is amazing.",
    img: jk,
  },
];


const Testimonial = () => {

    //slider config
var settings={
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
        {
            breakPoint: 10000,
            settings:{
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: true,
            },
        },

        {
             breakPoint: 1024,
            settings:{
                slidesToShow: 2,
                slidesToScroll: 1,
                initialSlide: 2,
            },
        },

        {
             breakPoint: 640,
            settings:{
                slidesToShow: 1,
                slidesToScroll: 1,
            },
        },
    ],
};

  return (
    <>
    <div className='pb-10'>
        <div className='container'>
            {/* header */}
            <div
             data-aos="slide-up"
            className='text-center mb-20 max-w-[400px] mx-auto'>
                <p className='text-sm bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary'>
                    What our customer says
                </p>
                <h1 className='text-3xl font-bold'>
                         Testimonials
                </h1>
                <p className='text-base font-serif text-gray-400'>
                       Hear from our readers who discovered amazing books and enjoyed our seamless service.{" "}
                </p>
            </div >
            {/* card section */}
            <div 
           /* className="grid grid-cols-1 max-w-[600px] mx-auto gap-6"*/
              data-aos-duration="300"
            data-aos="zoom-in"
            >
         <Slider {...settings}>
                 {testimonialData.map((data)=>(
                    <div className='my-6'>
                        <div className='flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-grey-800 bg-primary/10 relative'>
                            <div>
                                <img src={data.img} 
                                alt="" 
                                className='rounded-full w-20 h-20 0bject-cover'/>
                            </div>
                            <div>
                               <div>
                                <p className='text-gray-500 text-sm'>
                                    {data.text}</p>
                                <h1 className='text-xl font-bold text-black/80 dark:text-white'>
                                    {data.name}</h1>
                               </div>
                            </div>
                             <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                        ,,
                      </p>
                        </div>
                       
                    </div>
            
                   ))}
                </Slider>
            </div>
        </div>
    </div>
    </>
  )
}

export default Testimonial