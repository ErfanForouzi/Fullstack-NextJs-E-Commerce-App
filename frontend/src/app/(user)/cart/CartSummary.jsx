import { createPayment } from "@/services/paymentService";
import {
  toPersianNumbers,
  toPersianNumbersWithComma,
} from "@/utils/toPersianNumbers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const CartSummary = ({ payDetail }) => {
  const { totalGrossPrice, totalOffAmount, totalPrice } = payDetail;
  const { isLoading, mutateAsync } = useMutation({ mutationFn: createPayment });

  const queryClient = useQueryClient();

  const createPaymentHandler = async () => {
    try {
      const { message } = await mutateAsync();
      toast.toString(message);
      queryClient.invalidateQueries({ queryKey: ["get-user"] });
    } catch (error) {
      if (error) toast.error(error?.response?.data?.message);
    }
  };


  return (
    <div class="w-full lg:border border-secondary-200 rounded-lg  text-sm">
      <div class="px-4 pt-3">
        <div class="flex justify-between w-full my-6 text-secondary-600">
          <span>
            قیمت کالاها
            <span> ({toPersianNumbers(payDetail?.orderItems.length)}) </span>
          </span>
          <span class="flex items-center gap-1">
            {" "}
            {toPersianNumbersWithComma(totalGrossPrice)} تومان{" "}
          </span>
        </div>
        <div class="flex justify-between w-full my-6 text-secondary-800">
          <span> جمع سبد خرید </span>
          <span class="flex items-center gap-1">
            {" "}
            {toPersianNumbersWithComma(totalPrice)} تومان{" "}
          </span>
        </div>
        <div class="flex justify-between w-full my-6 text-[#2e7b32]">
          <span> سود شما از خرید </span>
          <span>
            <span>
              (
              {toPersianNumbers(
                ((totalOffAmount / totalGrossPrice) * 100).toFixed(2)
              )}%
              )
            </span>
            {toPersianNumbersWithComma(totalOffAmount)} تومان
          </span>
        </div>
      </div>
      <button
      onClick={createPaymentHandler}
        class="hidden w-11/12 lg:flex items-center justify-center bg-mainDigikala py-3 
      rounded-md text-white mx-auto text-sm mb-2"
      >
        تایید و تکمیل سفارش
      </button>
    </div>
  );
};
export default CartSummary;
