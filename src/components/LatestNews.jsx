import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex gap-2 items-center bg-base-200 p-3'>
            <p className='bg-secondary text-white p-2 text-xl'>
                Latest
            </p>
            <Marquee speed = {100} pauseOnHover={true} className=''>
                <p className='font-bold text-xl flex gap-2   '>
                    Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Magni, nesciunt.
                </p>

            </Marquee>
        </div>
    );
};

export default LatestNews;