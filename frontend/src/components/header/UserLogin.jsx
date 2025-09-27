"use client";
import Divider from '@/common/Divider'
import { logout } from '@/services/authServices';
import { toPersianNumbers } from '@/utils/toPersianNumbers'
import Link from 'next/link'
import React from 'react'
import toast from 'react-hot-toast';

export default function UserLogin({setShow,show,user}) {

  const handleLogout = async () => {
    try {
      await logout();
     location.reload()
      toast.success("شما با موفقیت خارج شدید");
    } catch (err) {
      toast.error(err?.response?.data?.message);
    }
  };

  return (
   <button
   onClick={()=>setShow(s=>!s)}
     className="relative flex justify-center items-center"
   >
     <span
       className="w-full h-full absolute top-0 right-0 z-50"
     ></span>
     <svg
       xmlns="http://www.w3.org/2000/svg"
       width="25"
       height="25"
       fill="currentColor"
       className="dropdownBtn bi bi-person stroke-[0.2] stroke-secondary-500 fill-secondary-500"
       viewBox="0 0 16 16"
     >
       <path
         d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"
       />
     </svg>
     <svg
     
       xmlns="http://www.w3.org/2000/svg"
       width="10"
       height="10"
       fill="currentColor"
       className="dropdownBtn bi bi-caret-down-fill stroke-[0.2] stroke-secondary-500 fill-secondary-500"
       viewBox="0 0 16 16"
     >
       <path
         d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"
       />
     </svg>
     <span
       className={`${show?'flex':'hidden'}  w-[250px] h-auto bg-secondary-0  border border-secondary-100 
            shadow-[1px_1px_3px_0px_rgba(0,0,0,0.2)] rounded-md absolute left-0  py-2 top-8  z-50`}
     >
       <ul
         className="w-full flex flex-col justify-center items-start text-sm"
       >
         <li
           className="flex justify-between items-center gap-2 p-4 w-full text-secondary-800 hover:bg-secondary-100"
         >
           <span className="text-base">{toPersianNumbers(user.phoneNumber)}</span>
           <span>
             <svg
               xmlns="http://www.w3.org/2000/svg"
               width="14"
               height="14"
               fill="currentColor"
               className="bi bi-chevron-left stroke-1 stroke-secondary-700 fill-secondary-700"
               viewBox="0 0 16 16"
             >
               <path
                 fill-rule="evenodd"
                 d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
               />
             </svg>
           </span>
         </li>
        <Divider className={'!my-1'}/>
         <li
           className="flex justify-between items-center gap-2 p-4 w-full text-secondary-800  hover:bg-secondary-100 "
         >
           <div className="flex items-center gap-2">
             <img
               src="/images/logo.svg"
               width="30"
               height="30"
               alt=""
             />
             <h3>{user.name}</h3>
           </div>
         </li>
         <Divider className={'!my-1'}/>
         <li
           className="flex justify-between items-center gap-2 p-4 h w-full text-secondary-800  hover:bg-secondary-100"
         >
          <Link  replace={true} href={'/profile/payments'}>
          <span className="flex gap-2 items-center">
             <svg
               xmlns="http://www.w3.org/2000/svg"
               width="22"
               height="22"
               fill="currentColor"
               className="bi bi-basket3"
               viewBox="0 0 16 16"
             >
               <path
                 d="M5.757 1.071a.5.5 0 0 1 .172.686L3.383 6h9.234L10.07 1.757a.5.5 0 1 1 .858-.514L13.783 6H15.5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H.5a.5.5 0 0 1-.5-.5v-1A.5.5 0 0 1 .5 6h1.717L5.07 1.243a.5.5 0 0 1 .686-.172zM3.394 15l-1.48-6h-.97l1.525 6.426a.75.75 0 0 0 .729.574h9.606a.75.75 0 0 0 .73-.574L15.056 9h-.972l-1.479 6z"
               />
             </svg>
             <span>سفارش ها</span>
           </span>
          </Link>
         </li>
         <Divider className={'!my-1'}/>
         <li
           className="flex justify-between items-center gap-2 p-4 w-full text-secondary-800  hover:bg-secondary-100"
         >
           <Link replace={true} href={user.role === "ADMIN" ? '/admin' : '/profile'}>
           <span className="flex gap-2 items-center">
             <svg
               xmlns="http://www.w3.org/2000/svg"
               width="22"
               height="22"
               fill="currentColor"
               className="bi bi-heart"
               viewBox="0 0 16 16"
             >
               <path
                 d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"
               />
             </svg>
             <span>رفتن به پنل</span>
           </span>
           </Link>
         </li>
         <Divider className={'!my-1'}/>
         <li
           className="flex justify-between items-center gap-2 p-4 w-full text-secondary-800 dark:text-text_dark/80 hover:bg-secondary-100"
         >
           <span className="flex gap-2 items-center">
             <svg
               xmlns="http://www.w3.org/2000/svg"
               width="22"
               height="22"
               fill="currentColor"
               className="bi bi-bell"
               viewBox="0 0 16 16"
             >
               <path
                 d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6"
               />
             </svg>
             <span>نقش : {user.role === "ADMIN" ? 'ادمین':'کاربر معمولی'}</span>
           </span>
           
         </li>
         <Divider className={'!my-1'}/>
         <li onClick={handleLogout}
           className="flex justify-between items-center gap-2 p-4 h w-full text-secondary-800  hover:bg-secondary-100"
         >
           <span className="flex gap-2 items-center">
             <svg
               xmlns="http://www.w3.org/2000/svg"
               width="22"
               height="22"
               fill="currentColor"
               className="bi bi-box-arrow-in-left stroke-1 -scale-x-100"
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
             <span>خروج از حساب کاربری</span>
           </span>
         </li>
       </ul>
     </span>
   </button>
  )
}
