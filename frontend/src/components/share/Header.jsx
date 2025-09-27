
"use client"
import { useState } from "react"
import { useGetUser } from "@/hooks/useAuth"
import Search from "@/common/Search"
import Menus from "@/components/header/Menus"
import NavbarLogo from "@/components/header/NavbarLogo"
import UserLogin from "@/components/header/UserLogin"
import Link from "next/link"
import CartHeader from "../header/CartHeader"
import DarkModeToggle from "@/common/DarkModeToggle"

export default function Header(){
    const [show,setShow] = useState(false);

    const {data,isLoading} = useGetUser()

    const {cart,user} = data || {}
    
    return(
        <section
        className={`w-full pt-3 flex flex-col sticky top-0 bg-secondary-0  z-20 ${isLoading ? 'blur-md':'blur-none'}`}
      >
        <div
          className="w-full px-4 flex flex-col lg:flex-row items-center  justify-between"
        >
          <div className="w-full  flex  items-center">
         <Link href={'/'}>
         <NavbarLogo/>
         </Link>
            <Search/>
          </div>
          <div className="w-full flex items-center justify-center my-3 lg:my-0 lg:justify-end px-2">
            <DarkModeToggle/>
            {user ? (

              <UserLogin user={user} setShow={setShow} show={show}/>
            ):(
<Link href={'/auth'}
              className="text-nowrap  border border-secondary-500 text-secondary-500
               flex items-center py-2 px-4 mr-5 rounded-lg font-iran_Bold text-xs gap-1 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-box-arrow-in-left fill-secondary-700 ml-1"
                viewBox="0 0 16 16"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 3.5a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 1 1 0v2A1.5 1.5 0 0 1 9.5 14h-8A1.5 1.5 0 0 1 0 12.5v-9A1.5 1.5 0 0 1 1.5 2h8A1.5 1.5 0 0 1 11 3.5v2a.5.5 0 0 1-1 0z"
                />
                <path
                  fill-rule="evenodd"
                  d="M4.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H14.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708z"
                />
              </svg>
              <span>ورود</span>
              <span>|</span>
              <span>ثبت نام</span>
            </Link>
            )}
            
            <span className="mx-4 text-secondary-200 text-lg"></span>

           <CartHeader cart={cart}/>
          
           
          </div>
        </div>
        <nav
          className="shadow-md  w-full flex items-center justify-between mt-4 mx-auto px-4 text-xs"
        >
          <div className="flex items-center justify-start relative">
           <Menus/>
          </div>
         
        </nav>
      </section>
    )
}