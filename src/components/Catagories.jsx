import React, { use } from 'react';
import { NavLink } from 'react-router';
import './Catagories.css'


const catagoryPromise = fetch('/categories.json').then(res => res.json());

const Catagories = () => {
    const catagory = use(catagoryPromise);
    // console.log(catagory)
    return (
        <div>
            <h1 className='font-bold'>All Catagories </h1>
            <div className='grid grid-cols-1 mt-2 gap-2 '>
                {
                    catagory.map(cat =>
                        <NavLink
                            to={`/catagories/${cat.id}`}
                            className="btn bg-white border-0 
                            hover:bg-base-200 text-accent font-semibold"
                            key={cat.id}>{cat.name}
                        </NavLink>)
                }
            </div>
        </div>
    );
};

export default Catagories;