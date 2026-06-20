import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'

import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import Customer1 from '../../assets/customer1.jpg'
import Customer2 from '../../assets/customer2.jpg'
import Customer3 from '../../assets/customer3.jpg'
import Customer4 from '../../assets/customer4.jpg'
import Customer5 from '../../assets/customer5.jpg'

import 'swiper/css'
import 'swiper/css/navigation'
import { FaStar } from 'react-icons/fa'

const Testi = () => {
  return (
    <section>
      <div className='max-w-[1400px] px-10 mx-auto py-20'>
        <Heading highlight="Customers" heading="Saying" />

        <div className='flex justify-end py-5 gap-x-3'>
          <button className='custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
            <IoIosArrowBack />
          </button>

          <button className='custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper
          navigation={{
            nextEl: '.custom-next',
            prevEl: '.custom-prev',
          }}
          loop={true}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => {
            return (
              <SwiperSlide
                key={item.id}
                className='bg-zinc-100 rounded-xl p-8'
              >
                <div className='flex gap-5 items-center'>
                  <div className='w-16 h-16 rounded-full overflow-hidden outline-2 outline-orange-500 outline-offset-4 '>
                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-full h-full object-cover'
                    />
                  </div>

                  <div>
                    <h5 className='text-xl font-bold'>{item.name}</h5>
                    <p className='text-zinc-600'>{item.profession}</p>
                    <span className='flex text-yellow-400 mt-2 text-xl gap-1'>{Array.from({length: item.rating}, (_,index)=>(
                      <FaStar/>

                    ))}</span>
                  </div>
                </div>

                <div className='mt-10 min-h-[15vh]'>
                  <p className='text-zinc-600'>{item.para}</p>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </section>
  )
}

export default Testi

const review = [
  {
    id: 1,
    name: "Emily Gupta",
    profession: 'Food Blogger',
    rating: '4',
    para: 'FreshBasket is my go-to store for all grocery needs. Their product is always fresh and the delivery is superfast.',
    image: Customer1,
  },
  {
    id: 2,
    name: "Ayush Sharma",
    profession: 'Chef',
    rating: '4',
    para: 'As a chef, quality of ingredients and everything are good. Consistently delivers the best vegetables, herbs and pantry staples.',
    image: Customer2,
  },
  {
    id: 3,
    name: "Alya Zehra",
    profession: 'Model',
    rating: '3',
    para: 'Shopping online with Grocify website has saved my time too much. Vegetables are in affordable prices.',
    image: Customer3,
  },
  {
    id: 4,
    name: "Vaibhav Arora",
    profession: 'Nutritionist',
    rating: '5',
    para: 'Grocify offers high quality products at reasonable prices. Their organic section is so impressive and their customer service is top.',
    image: Customer4,
  },
  {
    id: 5,
    name: "Carlos Mendes",
    profession: 'Fitness Coach',
    rating: '5',
    para: 'I appreciate the collection of food and clean-label products. Grocify has been a great partner in my wellness journey!',
    image: Customer5,
  },
]