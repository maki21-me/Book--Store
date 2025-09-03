import React from 'react'
import Book1 from "../../assets/Images/book5.jpeg";
import Book2 from "../../assets/Images/book2.jpeg";
import Book3 from "../../assets/Images/book6.jpeg";
import Book4 from "../../assets/Images/book4.jpeg";
import Book5 from "../../assets/Images/book1.jpeg";
import { FaStar } from "react-icons/fa6";

const BooksData = [
    {
        id: 1,
        img: Book1,
        title: "Rich Dad Poor Dad",
        rating: "4.5",
        author: "Robert T. Kiyosaki",
    },

    {
        id: 2,
        img: Book2,
        title: " Lost Boy",
        rating: "4.7",
          author: "Linda Newbery",
    },

    {
        id: 3,
        img: Book3,
        title: "Atomic Habits",
        rating: "5.0",
         author: "James Clear",
    },

    {
        id: 4,
        img: Book4,
        title: "Limitless",
        rating: "5.0",
        author: "Jim Kwik",
    },

    {
        id: 5,
        img: Book5,
        title: "The Life Inside",
        rating: "4.5",
        author: "Andy West",
    }


];

const AllBooks = () => {
  return (
    <>
    <div className='py-10'>
        <div className='container placeholder-gray-100'>
            {/* header */}
            
            <div 
             data-aos="slide-up"
            className='text-center mb-20 max-w-[400px] mx-auto'>
                <p className='text-sm bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary'>
                Best Books
                </p>
                <h1 className='text-3xl font-bold '>
                    Top Books
                </h1>
                <p className='text-base font-sans text-gray-500 '>
                 Explore top-rated books that inspire, teach, and transform.{" "} 
                </p>
            </div>
{/* card */}
<div  data-aos="slide-up">
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5'>
        {BooksData.map((data)=>(
            <div className='space-y-3'>
                <img 
                src={data.img}
                 alt="" 
                 className='h-[220px] w-[150px] object-cover rounded-md'
                 />
                 <div>
                    <h2 className='font-semibold'>
                        {data.title}
                    </h2>
                    <p className='text-sm text-gray-700 dark:text-grey-400'>
                        {data.author} </p>
                        <div className='flex items-center gap-1'>
                            <FaStar
                            className='text-yellow-500' />
                            <span> {data.rating}</span>
                        </div>
                 </div>
            </div>
        ))
        }
        </div>
        <div className='flex justify-center'>
            <button className='text-center mt-10 cursor-pointer bg-primary text-white py-2 px-5 rounded-full'>
                 View All Books
                 </button>
        </div>
       </div>
     </div>
 </div>
 </>
  )
}

export default AllBooks