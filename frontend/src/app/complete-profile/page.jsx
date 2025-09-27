"use client";
import { completeProfile } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";
import TextField from "@/common/TextField";

const Page = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  const { mutateAsync, isLoading, data, error } = useMutation({
    mutationFn: completeProfile,
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { message } = await mutateAsync({ name, email });
      toast.success(message);
      router.push("/");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <section className="container mt-10">
    <div className="w-full max-w-sm md:max-w-lg mx-auto shadow-lg 
     bg-secondary-0  border border-secondary-400  pt-7 rounded-lg flex items-center 
     justify-center flex-col h-[600px]">
        <form
          onSubmit={submitHandler}
          className="mx-6 w-full h-full flex flex-col justify-evenly text-secondary-500 p-5"
        >
          <h1 className="text-center text-3xl">تکمیل پروفایل👀</h1>
          <TextField
            label={"نام و نام خانوادگی"}
            value={name}
            onChange={(e) => setName(e.target.value)}
            name={"name"}
            className="text-black"
            />
          <TextField
            label={"ایمیل"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name={"email"}
            className="text-black"
          />
          <button className="btn btn--primary w-full" type="submit">
            تکمیل پروفایل
          </button>
        </form>
    </div>
</section>
   
  );
};

export default Page;
