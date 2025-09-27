"use client";
import ProductsFilter from "./ProductsFilter";
import ProductSort from "./ProductSort";

const CategorySidebar = ({ categories }) => {
 
  return (
    <div class="xl:w-1/5 lg:w-1/4 w-full lg:flex h-full sticky top-2">
    <div
      class="w-full h-auto border border-secondary-400 rounded-lg flex flex-col items-start justify-start p-4 text-secondary-800"
    >
      <h2 class="text-lg mb-3">فیلترها</h2>
      <ProductsFilter categories={categories}/>
      <ProductSort/>

      </div>
      </div>
   
  );
};

export default CategorySidebar;
