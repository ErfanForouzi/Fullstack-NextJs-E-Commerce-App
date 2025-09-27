"use client";
import Loading from "@/common/Loading";
import { useGetProductById } from "@/hooks/useProducts";
import React from "react";

const page = ({ params }) => {
  const { id } = params;
  const { data, isLoading } = useGetProductById(id);
  const { product } = data || {};
  if(isLoading) return <Loading/>
  return <div>show product info - {product.category.title}</div>;
};

export default page;
