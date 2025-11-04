import React from 'react';
import { FaInstagramSquare, FaTwitter } from 'react-icons/fa';
import { ImFacebook2 } from 'react-icons/im';

const FindUs = () => {
    return (
        <div>
            <h1 className='font-bold'>Find Us On</h1>
            <div className="join join-vertical mt-3 w-full">
                <button className="btn bg-base-100
                    justify-start  font-semibold text-lg join-item"><ImFacebook2 />FaceBook
                </button>
                <button className="btn bg-base-100
                    justify-start  font-semibold text-lg join-item"><FaTwitter />Twitter
                </button>
                <button className="btn bg-base-100
                    justify-start  font-semibold text-lg join-item"><FaInstagramSquare />Instagram
                </button>
            </div>
        </div>
    );
};

export default FindUs;