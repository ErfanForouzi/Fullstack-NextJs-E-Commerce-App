"use client";
import CategoryForm from "@/components/CategoryForm";
import { useAddCategory } from "@/hooks/useCategories";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export const categoryTypes = [
    {
      id: 1,
      label: "محصول",
      value: "product",
    },
    {
      id: 2,
      label: "پست",
      value: "post",
    },
    {
      id: 3,
      label: "تیکت",
      value: "ticket",
    },
    {
      id: 4,
      label: "نظرات",
      value: "comment",
    },
  ];
  

const AddCategoryPage = () => {
const router = useRouter()
    const {mutateAsync,isLoading} = useAddCategory()
    const [category,setCategory ] = useState({
        title:"",
        englishTitle:"",
        description:"",
    })
    const [selectedType,setSelectedType] = useState("")

    const handleChange = (e)=>{
        setCategory({...category,[e.target.name]:e.target.value})
    }

    const onSubmit = async(e)=>{
        e.preventDefault();
        try {
            const {message} = await mutateAsync({...category,type:selectedType.value})
            toast.success(message)
            router.push("/admin/categories")
        } catch (error) {
            toast.error(error?.response?.data?.message)
        }
    }

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-xl mb-4 font-bold">اضافه کردن دسته بندی</h1>
      <CategoryForm
      category={category}
      handleChange={handleChange}
      isLoading={isLoading}
      onSubmit={onSubmit}
      setSelectedType={setSelectedType}
      selectedType={selectedType}
      />
    </div>
  );
};

export default AddCategoryPage;
