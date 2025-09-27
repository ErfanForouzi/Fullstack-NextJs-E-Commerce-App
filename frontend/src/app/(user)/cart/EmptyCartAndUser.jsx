import Link from "next/link";
export default function EmptyCartAndUser() {
  return (
    <section className="w-full font-iran_Bold text-secondary-400  my-5 relative">
    
    <div className="w-[90%] my-14 lg:my-4 mx-auto flex flex-col-reverse lg:flex-row gap-2">
      <div className="w-full lg:w-[75%] content shadow-md lg:shadow-none rounded-lg">
        <div className="w-full flex flex-col items-center justify-center text-center
        border border-secondary-200 py-7 rounded-lg
        ">
          <img className="w-50 h-[150px]" src="/images/emptyCart.svg"/>
          <h2 className="text-lg my-5 text-secondary-900">
            سبد خرید شما خالی است!
          </h2>
          <p className="text-sm  text-secondary-600  h-10 max-h-14">
            می‌توانید برای مشاهده محصولات بیشتر به صفحات زیر بروید:
          </p>
          <Link className="bg-primary-100 px-3 py-2 rounded-lg" href={'/products'}>
          دیدن محصولات
          </Link>
        </div>
      </div>
      <div className="w-full lg:w-[25%] static lg:sticky top-4  h-full shadow-md lg:shadow-none rounded-lg">
        <div className="w-full py-5 px-4 border border-secondary-200  rounded-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center justify-start gap-2 ">
             <Link href={'/auth'}>
             <svg className="bi bi-box-arrow-left" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#f9a825"  viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M6 12.5a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v2a.5.5 0 0 1-1 0v-2A1.5 1.5 0 0 1 6.5 2h8A1.5 1.5 0 0 1 16 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 12.5v-2a.5.5 0 0 1 1 0z"/>
                <path fill-rule="evenodd" d="M.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L1.707 7.5H10.5a.5.5 0 0 1 0 1H1.707l2.147 2.146a.5.5 0 0 1-.708.708z"/>
              </svg>
              <a className="font-iran_Medium text-[16px] text-secondary-900">ورود به حساب کاربری</a>
             </Link>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" 
            width="16" height="16" fill="#808080" className="bi bi-chevron-left" viewBox="0 0 16 16">
              <path fill-rule="#808080" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"/>
            </svg>
          </div>
          <p className="text-sm leading-6 my-4 text-secondary-600">
            برای مشاهده محصولاتی که پیش‌تر به سبد خرید خود اضافه کرده‌اید وارد شوید.
          </p>
          
        </div>
      </div>
    </div>
  </section>
  )
}
