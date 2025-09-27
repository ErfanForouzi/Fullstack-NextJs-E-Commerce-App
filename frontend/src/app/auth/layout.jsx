export default function AuthLayout({children}){
    return(
        <section className="container mt-10">
        <div className="w-full max-w-sm md:max-w-lg mx-auto shadow-lg 
         bg-secondary-0  border border-secondary-400  pt-7 rounded-lg flex items-center 
         justify-center flex-col h-[600px]">
            <img className="w-[150px] h-10 mt-4" src="/images/logo.svg"/>
            {children}
        </div>
    </section>
    )
}