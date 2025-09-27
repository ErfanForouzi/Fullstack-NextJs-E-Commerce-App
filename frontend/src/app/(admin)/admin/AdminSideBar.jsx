"use client";
import { logout } from "@/services/authServices";
import Link from "next/link";
import React from "react";
import toast from "react-hot-toast";

const AdminSideBar = () => {
  const handleLogout = async () => {
    try {
      await logout();
      location.href = "/";
      toast.success("شما با موفقیت خارج شدید");
    } catch (err) {
      toast.error(err?.response?.data?.message);
    }
  };
  return (
    <div>
      <ul className="flex flex-col space-y-8">
        <li>
          <Link href={"/"}>صفحه اصلی</Link>
        </li>
        <li>
          <Link href={"/admin"}>داشبورد</Link>
        </li>
        <li>
          <Link href={"/admin/users"}>کاربران</Link>
        </li>
        <li>
          <Link href={"/admin/products"}>محصولات</Link>
        </li>
        <li>
          <Link href={"/admin/categories"}>دسته بندی</Link>
        </li>
        <li>
          <Link href={"/admin/payments"}>سفارشات</Link>
        </li>
        <li>
          <Link href={"/admin/coupons"}>کد تخفیف</Link>
        </li>
        <li>
          <button onClick={handleLogout}>خروج از حساب</button>
        </li>
      </ul>
    </div>
  );
};

export default AdminSideBar;
