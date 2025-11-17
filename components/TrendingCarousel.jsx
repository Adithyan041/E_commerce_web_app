import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const trendingData = [
  { title: "Winter Collection", img: "/assets/winter.jpg" },
  { title: "Street Wears", img: "/assets/streetwear.jpg" },
  { title: "Mens Fashion", img: "/assets/Mens.jpg" },
  { title: "Women's Fashion", img: "/assets/women.jpg" },
];

const TrendingCarousel = () => {
  return (
    <section className="w-full max-w-7xl mt-12 text-white">
      <h2 className="text-3xl font-bold mb-4"> Trending Collections</h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {trendingData.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="rounded-xl overflow-hidden bg-gray-800 shadow-lg">
              <img src={item.img} alt={item.title} className="w-full h-52 object-cover" />
              <div className="p-4 text-center font-semibold">{item.title}</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TrendingCarousel;