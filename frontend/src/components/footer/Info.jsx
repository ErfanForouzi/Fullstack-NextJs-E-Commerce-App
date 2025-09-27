import React from 'react'

export default function Info() {
  return (
    <div className="w-full h-auto px-5 py-7 flex">
    <div
      className="w-2/3 flex flex-col justify-center items-start"
    >
      <img width="195" height="30" src="/images/logo-new.svg" />
      <div
        className="flex items-center justify-start mt-4 gap-5 text-secondary-800  text-xs"
      >
        <p className="text-nowrap">تلفن پشتیبانی ۶۱۹۳۰۰۰۰ - ۰۲۱</p>
        <div>|</div>
        <p className="text-nowrap">۰۲۱-۹۱۰۰۰۱۰۰</p>
        <div>|</div>
        <p className="text-nowrap">۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم</p>
      </div>
    </div>
    <div className="w-1/3 flex justify-end items-start font-iran_Medium">
      <div
        className="w-auto h-auto cursor-pointer border border-secondary-500  py-3 px-6 flex items-center gap-2 rounded-lg text-xs text-secondary-500"
      >
        بازگشت به بالا
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          fill="currentColor"
          className="bi bi-chevron-up stroke-[0.5] stroke-secondary-600 fill-secondary-500"
          viewBox="0 0 16 16"
        >
          <path
            fill-rule="evenodd"
            d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z"
          />
        </svg>
      </div>
    </div>
  </div>
  )
}
