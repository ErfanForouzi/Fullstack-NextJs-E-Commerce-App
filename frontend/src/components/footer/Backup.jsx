import React from 'react'

export default function Backup() {
  return (
   
    <div className="w-full h-auto py-7 px-5 flex justify-around mx-auto">
    <div className="flex flex-col justify-center items-center">
      <img
        className="w-14 h-14 rounded-lg"
        src="/images/footer/express-delivery.svg"
      />
      <p
        className="text-[11px]  my-2 text-nowrap text-secondary-800"
      >
        اﻣﮑﺎن ﺗﺤﻮﯾﻞ اﮐﺴﭙﺮس
      </p>
    </div>
    <div className="flex flex-col justify-center items-center">
      <img
        className="w-14 h-14 rounded-lg"
        src="images/footer/cash-on-delivery.svg"
      />
      <p
        className="text-[11px]  my-2 text-nowrap text-secondary-800"
      >
        امکان پرداخت در محل
      </p>
    </div>
    <div className="flex flex-col justify-center items-center">
      <img
        className="w-14 h-14 rounded-lg"
        src="/images/footer/support.svg"
      />
      <p
        className="text-[11px]  my-2 text-nowrap text-secondary-800"
      >
        ۷ روز ﻫﻔﺘﻪ، ۲۴ ﺳﺎﻋﺘﻪ
      </p>
    </div>

    <div className="flex flex-col justify-center items-center">
      <img
        className="w-14 h-14 rounded-lg"
        src="/images/footer/days-return.svg"
      />
      <p
        className="text-[11px] my-2 text-nowrap text-secondary-800"
      >
        هفت روز ضمانت بازگشت کالا
      </p>
    </div>
    <div className="flex flex-col justify-center items-center">
      <img
        className="w-14 h-14 "
        src="/images/footer/original-products.svg"
      />
      <p
        className="text-[11px]  my-2 text-nowrap text-secondary-800"
      >
        ﺿﻤﺎﻧﺖ اﺻﻞ ﺑﻮدن ﮐﺎﻟﺎ
      </p>
    </div>
  </div>
  )
}
