export default function BottomNavigation() {
  return (
    <section
    className="w-full grid lg:hidden grid-cols-4 h-14 fixed bottom-0 shadow-sm  !z-[100]"
  >
    <a
      className="flex flex-col items-center justify-center bg-secondary-100  text-[10px] 
      sm:text-xs relative group text-secondary-500"
      href=""
    >
      <span
        className="w-0 h-full absolute bg-[rgba(0,0,0,0.3)] dark:bg-gray group-hover:animate-[resNavAnimation_0.5s_ease-in-out]"
      ></span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="23"
        height="23"
        fill="currentColor"
        className="bi bi-house-door-fill"
        viewBox="0 0 16 16"
      >
        <path
          d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5"
        />
      </svg>
      <span className="my-1">خانه</span>
    </a>
    <a
      className="flex flex-col items-center justify-center bg-secondary-100  text-[10px] 
      sm:text-xs relative group text-secondary-500"
      href=""
    >
      <span
        className="w-0 h-full absolute bg-[rgba(0,0,0,0.3)] dark:bg-gray group-hover:animate-[resNavAnimation_0.5s_ease-in-out]"
      ></span>
      <svg
        className="bi bi-grid stroke-[0.2] stroke-neutral-500"
        xmlns="http://www.w3.org/2000/svg"
        width="23"
        height="23"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path
          d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"
        />
      </svg>
      <span className="my-1">محصولات</span>
    </a>

    <a
      className="flex flex-col items-center justify-center bg-secondary-100  text-[10px] 
      sm:text-xs relative group text-secondary-500"
      href=""
    >
      <span
        className="w-0 h-full absolute bg-[rgba(0,0,0,0.3)] dark:bg-gray group-hover:animate-[resNavAnimation_0.5s_ease-in-out]"
      ></span>
      <svg
        className="bi bi-cart2 stroke-[0.2] stroke-neutral-500 -scale-x-100"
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
      <span className="my-1">سبد خرید</span>
    </a>
    
    <a
     className="flex flex-col items-center justify-center bg-secondary-100  text-[10px] 
     sm:text-xs relative group text-secondary-500"
     href=""
    >
      <span
        className="w-0 h-full absolute bg-[rgba(0,0,0,0.3)] dark:bg-gray group-hover:animate-[resNavAnimation_0.5s_ease-in-out]"
      ></span>
      <svg
        className="bi bi-person stroke-[0.2] stroke-neutral-500"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path
          d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"
        />
      </svg>
      <span className="my-1">دیجی‌کالای من</span>
    </a>
  </section>
  )
}
