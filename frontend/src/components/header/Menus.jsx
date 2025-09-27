import Link from 'next/link'

export default function Menus() {
  return (
    <ul className="flex items-center text-secondary-600">
              
    <li
      className="flex flex-col ml-6 after:w-0 after:h-[3px] after:bg-[#f00] after:rounded-t-lg after:transition-all after:duration-400 after:ease-in-out hover:after:transition-all hover:after:duration-400 hover:after:ease-in-out hover:after:w-full"
    >
      <div className="flex items-center gap-1 py-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          className="bi bi-basket-fill"
          viewBox="0 0 16 16"
        >
          <path
            d="M5.071 1.243a.5.5 0 0 1 .858.514L3.383 6h9.234L10.07 1.757a.5.5 0 1 1 .858-.514L13.783 6H15.5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 6h1.717zM3.5 10.5a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0z"
          />
        </svg>
        <Link  href="/products">محصولات</Link>
      </div>
    </li>

   
    <span className="ml-4 text-lg text-gray">|</span>
    <li
      className="flex flex-col ml-6 after:w-0 after:h-[3px] after:bg-[#f00] after:rounded-t-lg after:transition-all after:duration-400 after:ease-in-out hover:after:transition-all hover:after:duration-400 hover:after:ease-in-out hover:after:w-full"
    >
      <div className="flex items-center gap-1 py-2">
        <a href="#">سوالی دارید؟</a>
      </div>
    </li>

    <li
      className="flex flex-col ml-3 after:w-0 after:h-[3px] after:bg-[#f00] after:rounded-t-lg after:transition-all after:duration-400 after:ease-in-out hover:after:transition-all hover:after:duration-400 hover:after:ease-in-out hover:after:w-full"
    >
      <div className="flex items-center gap-1 py-2">
        <a href="#">در دیجی‌کالا بفروشید!</a>
      </div>
    </li>
  </ul>
  )
}
