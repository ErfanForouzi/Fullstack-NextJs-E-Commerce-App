import { toPersianNumbers } from "@/utils/toPersianNumbers";
import Link from "next/link";

export default function CartHeader({cart}) {
  return (
    <Link href={'/cart'} class="relative">
            <svg
              className="bi bi-cart2 -scale-x-100 cursor-pointer fill-secondary-700"
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="23"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"
              />
            </svg>
            
            {
            cart?.productDetail?.length > 0 ? (
              <span
              class="absolute bottom-[-10px] right-[-5px] bg-red-500 text-white  text-xs py-[1px] px-[4px] rounded-sm "
              >
                {toPersianNumbers(cart?.productDetail?.length)} 
              </span>
            ):null
           }
             
            </Link>
  )
}
