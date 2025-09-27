"use client";
import Loading from "@/common/Loading";
import ProductForm from "@/components/ProductForm";
import { useGetCategories } from "@/hooks/useCategories";
import { useGetProductById, useUpdateProduct } from "@/hooks/useProducts";
import { includeObj } from "@/utils/objectUtils";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const productListTableKeys = [
  "title",
  "description",
  "slug",
  "brand",
  "price",
  "discount",
  "offPrice",
  "countInStock",
  "imageLink",
];

const page = () => {
  const { id } = useParams();
  const { data, isLoading: isLoadingProduct } = useGetProductById(id);
  const { product } = data || {};
  const { data: categoryData } = useGetCategories();
  const { categories } = categoryData || {};
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    slug: "",
    brand: "",
    price: "",
    discount: "",
    offPrice: "",
    countInStock: "",
    imageLink: "",
  });
  const [tags, setTags] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const router = useRouter();
  const { isLoading, mutateAsync } = useUpdateProduct();

  
  useEffect(() => {
    if (product) {
      setFormData(includeObj(product, productListTableKeys));
      setSelectedCategory(product.category);
      setTags(product.tags);
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { message } = await mutateAsync({
        productId: product._id,
        data: {
          ...formData,
          tags,
          category: selectedCategory._id,
        },
      });
      toast.success(message);
      router.push("/admin/products");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };
  if (isLoadingProduct) return <Loading />;

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-xl mb-4 font-bold">ویرایش کردن محصول</h1>
      <ProductForm
         onSubmit={handleSubmit}
         categories={categories}
         setSelectedCategory={setSelectedCategory}
         selectedCategory={product.category}
         tags={tags}
         setTags={setTags}
         isLoading={isLoading}
         productData={formData}
         productDataOnChange={handleChange}
      />
    </div>
  );
};

export default page;
