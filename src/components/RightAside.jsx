import React from 'react';
import Login from './Login';
import FindUs from './FindUs';
import Qzone from './Qzone';

const RightAside = () => {
    return (
        <div className='sticky top-0 w-fit'>
            <h1 className='font-bold'>Login With</h1>
            <div className='space-y-8'>
                <Login></Login>
                <FindUs></FindUs>
                <Qzone></Qzone>
            </div>

        </div>
    );
};

export default RightAside;