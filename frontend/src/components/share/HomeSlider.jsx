"use client";
import { Navigation, Pagination } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

export default function HomeSlider() {
  const imgSrcs = [
    "/images/slider/26269ef4c1aea88c6a8c584e38edb3cc82e9d881_1727794492.webp",
    "/images/slider/93f2230a0e5c49875379337c8fd9154818fbb136_1751187286.webp",
    "/images/slider/847c749cb9b98fec0180a643655f05b844c86666_1727775389.webp",
    "/images/slider/39324912bca87538c170c000f0b020eb0ff2070c_1727524912 copy.webp",
  ];
  return (
    <div
      className="home-slider swiper slider w-[95%] 
    mx-auto sm:w-full rounded-xl lg:rounded-none h-[180px] lg:h-[400px] relative group
     !overflow-x-hidden"
    >
      <Swiper
        className="swiper-wrapper"
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        dir="rtl"
        rewind={true}
        navigation={true}
      >
        {imgSrcs.map((slideImg) => (
          <SwiperSlide key={`img-${slideImg}`}>
            <a href="#" class="swiper-slide">
              <img class="object-cover w-full h-full" src={slideImg} />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
