import React from 'react'

export default function FooterBottomLogo() {
  return (
    <div className="w-full px-5 py-7">
              <div
                className="w-full h-auto px-5 py-4 rounded-lg flex mx-auto bg-gradient-to-r from-[#3c4b6d] to-[#3c4b6d] dark:bg-gradient-to-r dark:from-[#ef4056] dark:to-[#3a3a3a]"
              >
                <div className="w-1/3 flex justify-start items-center">
                  <img
                    className="w-12 h-11"
                    src="../res/main_page/footer/market/footerlogo2.webp"
                  />
                  <h2
                    className="text-white  mx-3 text-[21px]"
                  >
                    دانلود اپلیکیشن دیجی کالا
                  </h2>
                </div>
                <div className="w-2/3 flex justify-end">
                  <img
                    className="w-36 h-11 rounded-md mx-2"
                    src="/images/footer/market/coffe-bazzar.svg"
                  />
                  <img
                    className="w-36 h-11 rounded-md mx-2"
                    src="/images/footer/market/myket.svg"
                  />
                  <img
                    className="w-36 h-11 rounded-md mx-2"
                    src="/images/footer/market/sib-app.svg"
                  />
                  <div
                    className="bg-white flex items-center justify-end rounded-md mr-4"
                  >
                    <img
                      className="w-12 h-11"
                      src="/images/footer/market/more.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
  )
}
