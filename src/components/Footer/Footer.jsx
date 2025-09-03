import React from 'react'
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa"

const FooterLinks = [
  { title: "Home", link: "/#" },
  { title: "About", link: "/#about" },
  { title: "Contact", link: "/#contact" },
  { title: "Blog", link: "/#blog" },
];

const Footer = () => {
  return (
    <div className='bg-gray-100 dark:bg-gray-950'>
      <div className="container">
        <div className='grid md:grid-cols-3 py-5'>
          {/* company details */}
          <div className='py-8 px-4'>
            <h1 className='sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3'>
              Books Store
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Discover your next favorite read with us. From timeless classics
              to modern bestsellers, we bring stories that inspire, educate, and
              entertain readers of all ages.
            </p>
            <br />

            {/* contact details */}
            <div className='flex items-center gap-3'>
              <FaLocationArrow />
              <p>Noida, Uttar Pradesh</p>
            </div>

            <div className='flex items-center gap-3 mt-2'>
              <FaMobileAlt />
              <p>+91 168327855</p>
            </div>

            {/* social Links */}
            <div className='flex items-center gap-4 mt-6'>
              <a href="#" aria-label="Instagram">
                <FaInstagram className="text-3xl hover:text-pink-500 duration-300" />
              </a>
              <a href="#" aria-label="Facebook">
                <FaFacebook className="text-3xl hover:text-blue-600 duration-300" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <FaLinkedin className="text-3xl hover:text-blue-500 duration-300" />
              </a>
            </div>
          </div>

          {/* Links section */}
          <div className='grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10'>
            <div className='py-8 px-4'>
              <h1 className='sm:text-xl font-bold sm:text-left text-justify mb-3'>
                Important Links
              </h1>
              <ul className='flex flex-col gap-3'>
                {FooterLinks.map((data, index) => (
                  <li
                    key={index}
                    className='cursor-pointer hover:translate-x-1 duration-300 hover:text-primary space-x-1 text-gray-500 dark:text-gray-400'
                  >
                    <a href={data.link}>{data.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* copyright section */}
        <div>
          <div className='border-t-2 border-gray-300 dark:border-gray-700'>
            <p className='text-center py-10 text-gray-600 dark:text-gray-400'>
              Copyright &copy; 2025. All rights reserved || Made with ❤️ by Meklit Anteneh 
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
