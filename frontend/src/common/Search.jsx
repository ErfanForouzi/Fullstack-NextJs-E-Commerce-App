export default function Search() {
  return (
    <div
              className="w-[600px] h-[44px] flex flex-grow relative border border-secondary-300 rounded-md mx-4 py-1 px-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                className="bi bi-search absolute top-[14px] right-4 stroke-[0.5] stroke-secondary-300 text-secondary-500 fill-secondary-500"
                viewBox="0 0 16 16"
              >
                <path
                  d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"
                />
              </svg>
              <input
                placeholder="جستجو"
                className="w-full outline-none bg-transparent text-xs py-2 px-12 text-secondary-500 placeholder:text-secondary-500"
                type="text"
              />
            </div>
  )
}
