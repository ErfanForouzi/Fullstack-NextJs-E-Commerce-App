import RadioInput from "@/common/RadioInput";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

const sortOptions = [
  { id: 1, value: "latest", label: "جدید ترین" },
  { id: 2, value: "earliest", label: "قدیمی ترین" },
  { id: 3, value: "popular", label: "محبوب ترین" },
];

const ProductSort = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [sort, setSort] = useState("");


  const createQueryString = useCallback(
    (name, value) => {
      const params = new URLSearchParams(searchParams);
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );



  const sortHandler = (e) => {
    const value = e.target.value;
    setSort(value);
    router.push(pathname + "?" + createQueryString("sort", value));
  };
  useEffect(() => {
    setSort(searchParams.get("sort") || "");
  }, [searchParams]);

  return (
    <div className="my-4">
      <h2 className="font-bold mb-4">مرتب سازی محصولات</h2>
      <ul className="space-y-8">
        {sortOptions.map((option) => (
          <RadioInput
            key={option.id}
            id={option.id}
            label={option.label}
            value={option.value}
            name={"product-sort"}
            onChange={sortHandler}
            checked={option.value === sort}
          />
        ))}
      </ul>
    </div>
  );
};

export default ProductSort;
