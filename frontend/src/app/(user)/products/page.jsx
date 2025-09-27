import { getCategories } from "@/services/categoryService";
import { getProducts } from "@/services/productService";
import React from "react";
import CategorySidebar from "./CategorySidebar";
import queryString from "query-string";
import Link from "next/link";
import { toLocalDateStringShort } from "@/utils/toLocalDate";
import AddToCart from "./[slug]/AddToCart";
import LikeProduct from "./LikeProduct";
import { cookies } from "next/dist/client/components/headers";
import { toStringCookies } from "@/utils/toStringCookies";
import { toPersianNumbers, toPersianNumbersWithComma } from "@/utils/toPersianNumbers";
import { FaCartPlus } from "react-icons/fa";

export const dynamic = "force-dynamic";

async function products({ searchParams }) {
  // const { categories } = await getCategories();
  // const { products } = await getProducts(queryStringParams);
  const cookieStore = cookies();
  const strCookies = toStringCookies(cookieStore);

  const productsPromise = getProducts(
    queryString.stringify(searchParams),
    strCookies
  );
  const categoryPromise = getCategories();

  const [{ products }, { categories }] = await Promise.all([
    productsPromise,
    categoryPromise,
  ]);

  return (
    <div className="w-[97%] mx-auto my-6 flex flex-col justify-start items-start mb-14">
      <div>
        <h2 className="text-secondary-900">همه شگفت‌انگیز‌ها</h2>
      </div>
      <div className="flex flex-col lg:flex-row gap-3 w-full my-4 relative">
        <CategorySidebar categories={categories} />
        <div className="w-full xl:w-4/5 lg:w-3/4">
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
          xl:[&>*:nth-of-type(4n)]:border-l-0 xl:[&>*:nth-of-type(4n+1)]:border-l 
          xl:[&>*:nth-of-type(4n+2)]:border-l xl:[&>*:nth-of-type(4n+3)]:border-l lg:[&>*:nth-of-type(3n)]:border-l-0 lg:[&>*:nth-of-type(3n+1)]:border-l lg:[&>*:nth-of-type(3n+2)]:border-l sm:[&>*:nth-of-type(2n)]:border-l-0 
          sm:[&>*:nth-of-type(2n+1)]:border-l"
          >
            {products.map((product) => (
              <div
               
                className="hover:z-10 relative hover:scale-105 transition-all duration-300 hover:shadow-[0_0_10px_0_rgba(0,0,0,0.3)] bg-secondary-0 border-b border-b-secondary-300 border-l-secondary-300 p-3 flex flex-col"
              >
                <div className="flex flex-row sm:flex-col gap-2">
                  <div className="w-auto lg:w-full flex justify-center my-2">
                    <Link  href={`/products/${product.slug}`}>
                    <img
                      className="w-auto h-auto sm:w-60 sm:h-60"
                      src={product.imageLink}
                    />
                    </Link>
                   
                  </div>
                  <div className="w-full flex flex-col gap-2 py-2 lg:py-1">
                    <h3 className="text-sm font-bold text-secondary-800 leading-6 line-clamp-2 text-ellipsis h-12 max-h-14">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between gap-1 text-xs">
                     <LikeProduct product={product}/>
                      <AddToCart product={product}>
                      <FaCartPlus className="fill-red-600 w-6 h-6"/>
                      </AddToCart>
                    </div>
                    <div className="flex items-center justify-between">
                    {product.discount ? (
                        <span className="bg-rose-700 py-[2px] px-1 rounded-full text-white text-xs">
                          {toPersianNumbers(product.discount)}%
                        </span>
                      ) : 
                      <span className="">
                        </span>
                      }
                      <div className="flex items-center gap-1 text-secondary-800">
                        <span> {toPersianNumbersWithComma(product.price)}</span>
                        <span className="text-xs">تومان</span>
                      </div>
                    </div>
                    <del className="flex justify-end text-secondary-400 text-xs">
                    {toPersianNumbersWithComma(product.offPrice)}
                    </del>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default products;