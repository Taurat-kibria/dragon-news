import React from 'react';
import { Link } from 'react-router';

const RegisterPage = () => {
    return (
        <div className='flex justify-center items-center pt-12'>

            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body py-[70px] px[60px] ">
                    <h1 className="text-2xl text-center font-bold">Login now!</h1>
                    <fieldset className="fieldset">

                        {/* your name */}
                        <label className="label">Name</label>
                        <input type="text" className="input" placeholder="Email" />

                        {/* photo url */}
                        <label className="label">Photo URL</label>
                        <input type="text" className="input" placeholder="Email" />

                        {/* email */}
                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email" />

                        {/* password */}
                        <label className="label">Password</label>
                        <input type="password" className="input" placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Login</button>
                        <p className='text-center  font-semibold pt-4'>
                            Already Have An Account ? <Link to='/auth/login'
                                className='text-secondary '>Log In</Link>
                        </p>
                    </fieldset>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;