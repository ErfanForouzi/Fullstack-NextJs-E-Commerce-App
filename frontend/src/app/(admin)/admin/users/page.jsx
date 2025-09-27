
"use client"
import Loading from '@/common/Loading';
import { useGetUsers } from '@/hooks/useAuth';
import React from 'react';
import UsersTable from './UsersTable';

const page = () => {
    const {isLoading,data} = useGetUsers()
    const {users}  = data || {}
    if(isLoading) return <Loading/>
    return (
        <div>
            <h1 className='font-bold'>لیست کاربران</h1>
            <UsersTable users={users}/> 
        </div>
    );
};

export default page;