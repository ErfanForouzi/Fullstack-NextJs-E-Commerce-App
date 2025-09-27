"use client";
import Loading from "@/common/Loading";
import http from "@/services/httpService";
import { toPersianNumbers, toPersianNumbersWithComma } from "@/utils/toPersianNumbers";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigation } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

export default function HomeProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getProducts() {
    setLoading(true);
    try {
      const { data } = await http.get("/product/list");
      const { products } = data.data;
      setProducts(products);
    } catch (error) {
      setProducts([]);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <section className="mt-3 w-full xl:w-11/12 mx-auto">
      {loading ? (
        <Loading />
      ) : (
        <Swiper
          className="swiper carousel  bg-mainDigikala py-4 px-5 lg:rounded-lg h-[300px]"
          modules={[Navigation]}
          spaceBetween={10}
          slidesPerView={7}
          pagination={{ clickable: true }}
          dir="rtl"
          rewind={true}
          navigation={true}
        >
          <SwiperSlide className="py-10 pr-4">
            <div className="swiper-slide flex flex-col justify-center items-start gap-3 w-auto ml-5">
              <img className="w-[88px] h-[88px]" src="/images/amazing/digi.svg" />
              <img
                className="w-[80px] h-[80px]"
                src="/images/amazing/Amazing.svg"
              />
              <div className="flex items-center gap-2  text-white text-xs py-2 px-3">
                <Link href={"/products"}>
                  <span>مشاهده همه</span>
                </Link>
                <svg
                  className="bi bi-chevron-left stroke-2 stroke-white"
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  height="10"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path
                    fill-rule="evenodd"
                    d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
                  />
                </svg>
              </div>
            </div>
          </SwiperSlide>
          {products.slice(0, 7).map((product) => (
            <SwiperSlide className="py-2">
              <a
                href="#"
                className="swiper-slide bg-white rounded-br-md rounded-tr-md p-2 w-40 min-w-40 flex flex-col mr-1"
              >
                <div className="flex flex-col gap-2">
                  <div className="w-full flex justify-center">
                    <img className="w-[132px] h-[132px]" src={product.imageLink} />
                  </div>
                  <h3 className="text-xs  text-gray-800 leading-6 line-clamp-2 text-ellipsis h-12 max-h-14">
                    {product.title}
                  </h3>
                  {product.countInStock > 0 && (
                    <div className="flex items-center gap-1  text-xs text-gray-700">
                      <svg
                        className="bi bi-clipboard-check stroke-[1px] stroke-green-600"
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0"
                        ></path>
                        <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"></path>
                        <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"></path>
                      </svg>
                      <span>موجود در انبار دیجی‌کالا</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    {product.discount ? (
                      <span className="bg-rose-700 py-[2px] px-1 rounded-full text-white text-xs">
                      {toPersianNumbers(product.discount)}%
                      </span>
                    ) : null}

                    <div className="flex items-center gap-1 text-gray-800">
                      <span className="text-sm">
                        {toPersianNumbersWithComma(product.price)}
                      </span>
                      <span className="text-xs">تومان</span>
                    </div>
                  </div>
                  {product.discount ? (
                    <del className="flex justify-end text-gray-400  text-xs pl-5">
                      {toPersianNumbersWithComma(product.offPrice)}
                    </del>
                  ) : null}
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
}
