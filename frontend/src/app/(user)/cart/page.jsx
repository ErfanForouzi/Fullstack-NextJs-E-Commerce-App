"use client"
import Loading from '@/common/Loading';
import { useGetUser } from '@/hooks/useAuth';
import Link from 'next/link';
import React from 'react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import EmptyCart from './EmptyCart';
import EmptyCartAndUser from './EmptyCartAndUser';
import { toPersianNumbers } from '@/utils/toPersianNumbers';

const page = () => {
    const {data,isLoading} = useGetUser()
    const {user,cart} = data || {};

    if(isLoading) return <Loading/>

    if(!user  || !data){
        return (
        <EmptyCartAndUser/>
        )
    }
    
  if (!user.cart?.products || user.cart?.products.length === 0)
    return (
     <EmptyCart/>
    );



    return (
      <section className="w-full font-iran_Bold text-secondary-400 my-5 relative">
    
      <div className="content">
        <div
          className="w-[98%] lg:w-[93%] xl:w-[90%] my-14 lg:my-4 mx-auto flex flex-col-reverse lg:flex-row gap-2 relative"
        >
          <div className="w-full lg:w-[75%] shadow-md lg:shadow-none rounded-lg">
            <div
              className="w-full lg:border lg:border-secondary-300 my-2 rounded-lg p-4 pb-16 lg:pb-0"
            >
              <div className="flex items-start justify-between relative">
                <div className="leading-7">
                  <h5 className="text-md font-iran_Medium text-secondary-900">
                    سبد خرید شما
                  </h5>
                  <p className="text-base font-bold text-secondary-600">
                    <span>{toPersianNumbers(cart?.productDetail?.length)}</span>
                    کالا
                  </p>
                </div>
              </div>

              <div className='flex flex-wrap'>
              { cart && cart.productDetail.map((cartItem)=>(
                    <CartItem key={cartItem._id} cartItem={cartItem}/>
                ))}
              </div>
            </div>
            
          </div>
          <div className='w-full lg:w-[25%] static lg:sticky top-4 h-full shadow-md lg:shadow-none rounded-lg'>
        <CartSummary payDetail={cart.payDetail}/>
          </div>
        </div>
      </div>
    </section>
    );
};

export default page;