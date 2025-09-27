"use client";

import Loading from "@/common/Loading";
import TextField from "@/common/TextField";
import { updateProfile } from "@/services/authServices";
import { includeObj } from "@/utils/objectUtils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const { useGetUser } = require("@/hooks/useAuth");

const MePage = () => {
  const { data, isLoading } = useGetUser();
  const { user } = data || {};
  const [formData,setFormData] = useState({});

  const queryClient = useQueryClient()
  const {isLoading:isUpdatingProfile,mutateAsync} = useMutation({
    mutationFn:updateProfile
  })
  
  const includesKey = ["name", "email", "phoneNumber", "biography"];


  useEffect(()=>{
if(user){
    setFormData(includeObj(user,includesKey))
}
  },[user])

  const handleSubmit = async e=>{
    e.preventDefault();
    try {
        const { message } = await mutateAsync(formData);
        queryClient.invalidateQueries({ queryKey: ["get-user"] });
        toast.success(message);
    } catch (err) {
        toast.error(err?.response?.data?.message)
    }
  }
  
  if (isLoading) return <p>در حال بارگذاری اطلاعات کاربر</p>;

  return (
    <div className="max-w-sm">
      <h1 className="font-bold">اطلاعات کاربری</h1>
      <form onSubmit={handleSubmit}>
        {Object.keys(includeObj(user,includesKey)).map((key)=>(
            <TextField
            key={key}
            label={key}    
            name={key} 
            value={formData[key] || ""}    
            onChange={(e)=>setFormData({...formData,[e.target.name]:e.target.value})}   
            />
        ))}
        <div>
          {isUpdatingProfile ? (
            <Loading width="40" heigh="20"/>
          ) : (
            <button className="btn btn--primary w-full mt-10" type="submit">
              تکمیل پروفایل
            </button>
          )}
        </div>
      </form>
      <div>

      </div>
    </div>
  );
};
export default MePage;
