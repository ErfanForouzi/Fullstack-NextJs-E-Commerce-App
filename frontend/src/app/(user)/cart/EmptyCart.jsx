import Link from "next/link";

export default function EmptyCart() {
  return (
    <section className="w-full  text-secondary-400  my-5 relative">
    
    <div className="w-[90%] my-14 lg:my-4 mx-auto flex flex-col-reverse lg:flex-row gap-2">
      <div className="w-full  content shadow-md lg:shadow-none rounded-lg">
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
    </div>
  </section>
  )
}
