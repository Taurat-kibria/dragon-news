import React from 'react';
import logo from '../../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex justify-center items-center flex-col gap-4 mt-10 '>
            <img src={logo} alt="" />
            <p className='text-accent '>
                Journalism Without Fear or Favour
            </p>
            
            <p className='text-accent font-semibold'>
                {format(new Date(), "EEEE, LLLL, d, yyy")}
            </p>
        </div>
    );
};

export default Header;