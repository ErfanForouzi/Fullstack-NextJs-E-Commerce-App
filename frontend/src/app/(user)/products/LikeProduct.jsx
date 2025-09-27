"use client"
import { likeProduct } from '@/services/productService';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';
import { AiFillLike, AiOutlineLike } from "react-icons/ai";
const LikeProduct = ({product}) => {
    const router = useRouter();
    const pathname = usePathname();
    const likeHandler = async()=>{
        try {
            const {message} = await likeProduct(product._id)
            toast.success(message)
            router.refresh(pathname)
        } catch (err) {
            toast.error(err?.response?.data?.message)
        }
    }
    return (
            <div>
        <button onClick={likeHandler}>
        {product.isLiked ? (
          <AiFillLike className="fill-primary-900 w-6 h-6" />
        ) : (
          <AiOutlineLike className="text-secondary-700 w-6 h-6" />
        )}
      </button>
    </div>
    );
};

export default LikeProduct;