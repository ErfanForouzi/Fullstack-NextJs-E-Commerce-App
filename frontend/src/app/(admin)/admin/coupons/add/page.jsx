"use client";
import RadioInput from "@/common/RadioInput";
import TextField from "@/common/TextField";
import { useGetProducts } from "@/hooks/useProducts";
import React, { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import Select from "react-select";
import { useAddNewCoupon } from "@/hooks/useCoupons";
import toast from "react-hot-toast";
import Loading from "@/common/Loading";
import { useRouter } from "next/navigation";
import CouponForm from "@/components/CouponForm";

const page = () => {
    const router = useRouter()
  const { data } = useGetProducts();
  const { products } = data || {};
  const [formData, setFormData] = useState({
    code: "",
    amount: 0,
    usageLimit: 0,
  });
  const [expireDate, setExpireDate] = useState(new Date());
  const [type, setType] = useState("percent");
  const [productIds, setProductIds] = useState([]);
  const { mutateAsync, isLoading } = useAddNewCoupon();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const { message } = await mutateAsync({
        ...formData,
        expireDate: new Date(expireDate).toISOString(),
        productIds: productIds.map((p) => p._id),
        type
      });
      toast.success(message);
      router.push("/admin/coupons")
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  

  return (
    <div>
      <h1 className="mb-4 font-bold text-xl">اضافه کردن کد تخفیف</h1>
      <CouponForm
      expireDate={expireDate}
      setExpireDate={setExpireDate}
      formData={formData}
      type={type}
      setType={setType}
      onFormChange={handleChange}
      isLoading={isLoading}
      onChangeSelect={setProductIds}
      onSubmit={onSubmit}
      options={products}
      />
    </div>
  );
};

export default page;
