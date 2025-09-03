import React from 'react'
import { GrSecure } from 'react-icons/gr'
import LibraryImg from "../../assets/Images/Library.jpeg"

const Banner = () => {
  return (
    <>
      <div className='py-10'>
        <div className='container'>
          <div className='grid grid-cols-1 sm:grid-cols-2 items-center gap-6'>
            
            {/* Image section */}
            <div>
              <img
                data-aos="zoom-in"
                src={LibraryImg}
                alt="Library"
                className='max-w-[400px] block mx-auto h-[350px] w-full drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover'
              />
            </div>

            {/* Text content section */}
            <div
              data-aos="slide-up"
              className='flex flex-col justify-center gap-6 sm:pt-0'
            >
              <h1 className='text-3xl sm:text-4xl font-bold'>
                Library at your fingertips
              </h1>
           <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 tracking-wide leading-relaxed font-sans">
                      Discover a wide collection of books across every genre, available anytime and anywhere. 
                    Whether you’re studying, researching, or reading for fun, our library brings knowledge 
                  right to your fingertips.
               </p>


              <div className='flex flex-col gap-4'>
                <div className='flex items-center gap-4'>
                  <GrSecure className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-violet-400' />
                  <p>Quality Books</p>
                </div>

                <div className='flex items-center gap-4'>
                  <GrSecure className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-orange-100 dark:bg-orange-400' />
                  <p>Fast Delivery</p>
                </div>

                <div className='flex items-center gap-4'>
                  <GrSecure className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-green-100 dark:bg-green-400' />
                  <p>Easy Payment Method</p>
                </div>

                <div className='flex items-center gap-4'>
                  <GrSecure className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-100 dark:bg-yellow-400' />
                  <p>Get Offers on Books</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Banner
