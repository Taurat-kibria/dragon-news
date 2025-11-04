import React from 'react';
import Header from '../components/Header/Header';
import LatestNews from '../components/LatestNews';
import Navbar from '../components/Navbar';
import LeftAside from '../components/LeftAside';
import RightAside from '../components/RightAside';
import { Outlet } from 'react-router';

const HomeLayout = () => {

    return (
        <div className='max-w-7xl mx-auto'>
            <header>
                <Header></Header>
            </header>
            <section className='w-11/12 mx-auto my-4'>
                <LatestNews></LatestNews>
            </section>
            <section className='w-11/12 mx-auto my-4'>
                <Navbar></Navbar>
            </section>
            <main
                className='w-11/12 mx-auto gap-5 my-4 grid grid-cols-12 '>

                <aside className='left col-span-3 '>
                    <LeftAside></LeftAside>
                </aside>


                <section className='middle col-span-6'>
                    <Outlet></Outlet>
                </section>
                <aside className="right col-span-3">
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default HomeLayout;