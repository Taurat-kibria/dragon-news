import React from 'react';
import classImg from "../assets/class.png"
import swimImg from "../assets/swimming.png"
import playImg from "../assets/playground.png"

const Qzone = () => {
    return (
        <div className='bg-base-300 p-3'>
            <h1 className='font-bold'>Q-Zone</h1>
            <img className='mt-3' src={classImg} alt="" />
            <img className='mt-3' src={swimImg} alt="" />
            <img className='mt-3' src={playImg} alt="" />

        </div>
    );
};

export default Qzone;