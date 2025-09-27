"use client";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useGetUser } from "@/hooks/useAuth";
import { useAddToCart } from "@/hooks/useCart";
import { FaCartPlus } from "react-icons/fa";
import Loading from "@/common/Loading";
import Link from "next/link";
import toast from "react-hot-toast";
const AddToCart = ({ product,children }) => {
  const queryClient = useQueryClient();

  const { isLoading, mutateAsync } = useAddToCart();
  const { data } = useGetUser();
  const router = useRouter();

  const { user } = data || {};

  const addToCartHandler = async () => {
    if (!user) {
      toast.error("لطفا ابتدالاگین کنید");
      router.push("/auth");
      return;
    }
    try {
      const { message } = await mutateAsync(product._id);
      toast.success(message);
      queryClient.invalidateQueries({ queryKey: ["get-user"] });
    } catch (error) {
      if (error) {
        toast.error(error?.response?.data?.message);
      }
    }
  };

  const isInCart = (user, product) => {
    if (!user) return false;
    return user.cart?.products.some((p) => p.productId === product._id);
  };
  return (
    <div className=" h-12 max-h-12 flex items-center justify-center">
      {isInCart(user, product) ? (
        <Link className=" bg-mainDigikala text-white px-3 py-2 rounded-lg" href={"/cart"}>ادامه سفارش</Link>
      ) : isLoading ? (
        <Loading />
      ) : (
        <button onClick={addToCartHandler} >
          {children}
        </button>
      )}
    </div>
  );
};
export default AddToCart;
