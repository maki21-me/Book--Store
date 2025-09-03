import React from 'react'
import Book1 from "../../assets/Images/book1.jpeg";
import Book2 from "../../assets/Images/book2.jpeg";
import Book3 from "../../assets/Images/book3.jpeg";
import Book5 from "../../assets/Images/book5.jpeg";
import { FaStar } from "react-icons/fa6";

const BooksData = [
    {
        id:1,
        img:Book1,
        title: "The Life Inside ",
        description:"An inspiring journey of self-discovery, healing, and hidden inner strength.",

    },

    {
        id:2,
        img: Book2,
        title: "Lost Boy",
        description:"A touching story of resilience, courage, and finding true belonging.",
    },

{
    id:3,
    img:Book3,
    title: "The Connections In Our Brain",
    description: "Explores how neurons link thoughts, emotions, and memory to shape behavior.",
},

{
    id:4,
    img:Book5,
    title: "Rich Dad Poor Dad",
    description:" A financial classic contrasting wealth mindsets, emphasizing assets and independence.",
}
    
];

const BestBooks = ({handleOrderPopup}) => {
  return (
    <>

<div className="py-10">
  <div className="container">
    {/* Header section */}
    <div className="text-center mb-20 max-w-[400px] mx-auto">
      <p className="text-sm font-serif mt-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
        Trending Books
      </p>
      <h1 className="text-3xl font-bold ">Best Books</h1>
      <p className="text-base leading-relaxed font-sans text-gray-500 ">
       Discover trending reads that inspire, challenge, and keep you hooked.{" "}
      </p>
    </div>

    {/* card section */}
    <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
      {BooksData.map((book) => (
        <div
          key={book.id}
          data-aos="zoom-in"
          className="rounded-2xl bg-white dark:bg-gray-800 hover:bg-primary dark:hover:bg-primary hover:text-white shadow-xl duration-300 group w-full max-w-[260px] h-[380px] flex flex-col justify-between"
        >
          {/* Image */}
          <div className="flex justify-center items-center h-[160px] mt-4">
            <img
              src={book.img}
              alt={book.title}
              className="max-w-[100px] max-h-full object-contain group-hover:scale-105 duration-300"
            />
          </div>

          {/* Content */}
          <div className=" p-4 text-center flex-1 flex flex-col justify-between">
            <div className="w-full flex items-center justify-center mb-2">
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
            </div>
            <h1 className="text-lg font-serif font-semibold">{book.title}</h1>
            <p className="text-sm leading-relaxed font-sans text-gray-600 group-hover:text-white duration-300 mt-2 line-clamp-3">
              {book.description}
            </p>
            <button
              onClick={handleOrderPopup}
              className="bg-primary to-secondary text-white px-4 py-2 rounded-full mt-4 hover:scale-105 duration-200 group-hover:bg-white group-hover:text-primary"
            >
              Order Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

    </>
  )
  
}

export default BestBooks