import React, {useState} from 'react'
import Pattern from '../../assets/Images/blue-pattern.png';
import Book1 from "../../assets/Images/book1.jpeg";
import Book2 from "../../assets/Images/book2.jpeg";
import Book3 from "../../assets/Images/book4.jpeg";

const ImageList= [
    {
        id:1,
        img:Book1,
        title: "The Life Inside ",
         author: "Andy West",
        description:"This inspiring narrative dives into the hidden battles within, showing how inner strength, emotions, and self-discovery shape the journey toward healing.",

    },

    {
        id:2,
        img: Book2,
        title: "Lost Boy",
        author: "Linda Newbery",
        description:"A heartfelt story about a young boy’s struggle for belonging, exploring themes of resilience, hope, courage, and finding one’s true identity.",
    },

{
    id:3,
    img:Book3,
    title: "Limitless",
     author: "Jim Kwik",
    description: "Reveals techniques to enhance memory, focus, and learning, empowering you to unlock your potential.",
},
    
];

const Hero = ({handleOrderPopup}) => {

    const [imageId, setImageId] =useState(Book3);
    const [title, setTitle] = useState("Limitless");
    const [author, setAuthor] = useState("Jim Kwik");
    const [description, setDescription] = React.useState(
        "Reveals techniques to enhance memory, focus, and learning, empowering you to unlock your potential."
    );

    const bgImage= {
        backgroundImage:`url(${Pattern})` ,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        width: "100%"
    };

  return (
    <>
    <div className='min-h-[550px] sm:min-h-[650px] bg-gray-100 flex items-center justify-center dark:bg-gray-950 dark:text-white duration-200'
    style={bgImage}
    >
        <div className='container pb-8 sm:pb-0'>
            <div className='grid grid-cols-1 sm:grid-cols-2'>
                {/*text-content-section*/}
                <div className='flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1'>
               <h1 
               data-aos= "zoom-out"
               data-aos-duration= "500"
               className='text-5xl sm:text-6xl lg:text-7px font-bold'>
             {title}
                <p 
                className='bg-clip-text text-transparent bg-gradient-to-b from-primary text-right text-sm to-secondary'>
                    {author} </p>
                </h1>
                <p 
                data-aos="slide-up"
                data-aos-duration="500"
                data-aos-delay="100"
                className='text-base sm:text-lg leading-relaxed font-serif'>
                    {description}
                   </p>
                      <div>
              <button 
              onClick={handleOrderPopup}
              data-aos="zoom-in"
              className='bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full mt-4 hover:scale-105 duration-200'>
                  Order Now
                     </button>
                </div>
                </div>

                {/* Image section */}
               <div className='min-h-[450px] flex justify-center items-center relative order-1 sm:order-2'>
                      
                  {/* main Image */}
                <div className='h-[300px] sm:h-[450px] overflow-hidden flex justify-center items-center'>
                   
                       <img
                        data-aos="zoom-in"
                        data-aos-once="true"
                       src={imageId}
                        alt="" 
                       className='w-[300px] h-[300px] sm:[h-450px] sm:w-[450px] sm:scale-125 object-contain mx-auto'
                       
                       />
                </div>

           {/* other Image list */}
<div className='flex justify-center gap-4 mt-4 lg:flex-col lg:mt-0 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-0 bg-white p-2 rounded-full'>
  {ImageList.map((data) => (
    <img
      key={data.id}
      src={data.img}
      className='max-w-[80px] h-[80px] object-contain inline-block hover:scale-110 duration-200 cursor-pointer'
      onClick={() => {
        setImageId(
          data.id === 1 ? Book1 :
          data.id === 2 ? Book2 :
          Book3
        );
        setTitle(data.title);
        setDescription(data.description);
        setAuthor(data.author);
      }}
    />
  ))}
</div>

               </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Hero