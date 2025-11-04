import React from 'react';
import { BsGithub } from 'react-icons/bs';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
    return (
        <div className='mt-4'>
            <p className='btn w-full btn-secondary btn-outline mb-2'>
                <FcGoogle size={25} />Login with Google
            </p>
            <p className='btn w-full btn-outline btn-primary'>
                <BsGithub size={25} />Login with Github
            </p>
        </div>
    );
};

export default Login;