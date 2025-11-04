import React from 'react';
import Navbar from './../components/Navbar';
import { Outlet } from 'react-router';


const LoginLayout = () => {
    return (
        <div className='max-w-7xl mx-auto pt-10 bg-base-200 min-h-screen'>
            <header>
                <Navbar></Navbar>
            </header>
            <main>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default LoginLayout;