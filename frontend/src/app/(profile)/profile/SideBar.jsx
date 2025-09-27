"use client";
import { logout } from "@/services/authServices";
import Link from "next/link";
import React from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const SideBar = () => {
  const router = useRouter()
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
          <button onClick={()=>router.push('/')}>صفحه اصلی</button>
        </li>
        <li>
          <Link href={"/profile"}>داشبورد</Link>
        </li>
        <li>
          <Link href={"/profile/me"}>اطلاعات کاربری</Link>
        </li>
        <li>
          <Link  href="/profile/payments">
            سفارشات
          </Link>
        </li>
        <li>
          <button onClick={handleLogout}>خروج از حساب</button>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;
