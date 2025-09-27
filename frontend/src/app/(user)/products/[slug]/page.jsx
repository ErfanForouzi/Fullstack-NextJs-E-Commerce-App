import { getOneProdcutBySlug, getProducts } from "@/services/productService";
import {
  toPersianNumbersWithComma,
  toPersianNumbers,
} from "@/utils/toPersianNumbers";
import React from "react";
import AddToCart from "./AddToCart";

const page = async ({ params }) => {
  const { slug } = params;
  const { product } = await getOneProdcutBySlug(slug);
  return (
    <div className="w-[97%] mx-auto my-5">
      <div className="w-full flex gap-3 lg:flex-row flex-col my-7">
        <div className="w-[40%] lg:flex">
          <div>
            <img className="rounded" src={product.imageLink} />
          </div>
        </div>
        <div className="lg:w-[60%] lg:mt-0 mt-5 w-full flex flex-col justify-start items-start gap-3">
          <h1 className="text-lg justify-start text-secondary-900">
            {product.title}
          </h1>
          <div className="flex lg:flex-row flex-col w-full my-1">
            <div className="lg:w-[65%] w-full flex flex-col justify-start items-start pl-3">
              <div className="lg:flex hidden items-center gap-2 w-full font-iran_Regular text-xs text-slate-400">
                <span className="text-nowrap mb-2">{product.description}</span>
              </div>


              <div className="w-full lg:flex hidden flex-col justify-start items-start gap-3 font-iran_Regular">
                <h3 className="text-lg  my-3 text-secondary-900">
                  ویژگی
                </h3>
                <div className="w-full grid grid-cols-3 gap-2">
                  {product.tags && product.tags.length > 0
                    ? product.tags.map((tag, index) => (
                        <div className="relative bg-slate-200 dark:bg-bg_dark2 text-xs rounded-md flex flex-col gap-2 justify-center items-start p-3 after:w-auto after:h-auto after:text-[10px] after:text-nowrap after:absolute after:-bottom-11 after:left-3 after:bg-[#323232] after:content-['LTPO3_Fluid_AMOLED'] after:text-white after:text-xs after:py-3 after:px-2 after:rounded-md after:z-50 after:hidden hover:after:flex">
                          <span>تگ شماره {index + 1}</span>
                          <b>{tag}</b>
                        </div>
                      ))
                    : null}
                </div>
              </div>

              <div className="my-5 w-full py-1 px-3  text-lg lg:flex justify-between
               items-center border border-secondary-300 rounded-md">
                <h3 className="text-secondary-700">ارسال رایگان برای این کالا</h3>
                <img src="/images/free-delivery.svg" alt="" />
              </div>
            </div>
            <div className="lg:w-[35%] w-full ">
              <div
                className="w-full flex flex-col justify-start items-start lg:border
               border-secondary-300 lg:bg-secondary-50  rounded-md py-4 px-3"
              >
                <div className="w-full lg:flex hidden justify-between items-center">
                  <span className="relative after:w-[300px] after:h-auto after:text-xs after:absolute after:top-5 after:left-0 after:bg-[#323232] after:content-['این_کالا_توسط_فروشنده_آن،_آسون_دیجیتال،_قیمت‌گذاری_شده‌_است.'] after:text-white after:font-iran_Medium after:py-3 after:px-2 after:rounded-md after:z-50 after:hidden hover:after:flex after:leading-6">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-info-circle"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                      <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                    </svg>
                  </span>
                  <div className="flex gap-1 items-center">
                    <h3 className="text-secondary-900 ">{toPersianNumbersWithComma(product.price)}</h3>
                    <span className="text-xs text-secondary-700 ">تومان</span>
                  </div>
                </div>

                {product.discount ? (
                  <div className="w-full my-2">
                    <div className="flex gap-2 text-mainDigikala items-center justify-start w-full text-xs">
                      <img
                        width="20"
                        height="20"
                        src="/images/fire-price.svg"
                      />
                      <span>این محصول در تخفیف قرار گرفته</span>
                    </div>
                    <div className="flex items-center text-secondary-900 justify-between text-xs mt-3">
                      <span>قیمت بعد از تخفیف</span>
                      <span className="text-mainDigikala">
                        {toPersianNumbersWithComma(product.offPrice)} تومان
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-3">
                      <span className="text-secondary-900 ">درصد تخفیف</span>
                      <span className="text-mainDigikala">
                        {toPersianNumbersWithComma(product.discount)} درصد
                      </span>
                    </div>
                  </div>
                ) : null}

                <div className="w-full mx-auto bg-mainDigikala text-white rounded-md lg:flex hidden justify-center items-center text-sm my-3">
                  <AddToCart product={product}>افزودن به سبد</AddToCart>
                </div>

                <div
                  className="flex my-2 w-full gap-1 items-center text-xs
                 text-slate-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    fill="currentColor"
                    className="bi bi-cart4 text-blue-600"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l.5 2H5V5zM6 5v2h2V5zm3 0v2h2V5zm3 0v2h1.36l.5-2zm1.11 3H12v2h.61zM11 8H9v2h2zM8 8H6v2h2zM5 8H3.89l.5 2H5zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
                  </svg>
                  <span>ارسال دیجی کالا</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;

export async function generateStaticParams() {
  const { products } = await getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}
