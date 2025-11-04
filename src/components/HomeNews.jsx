import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from './NewsCard';

const HomeNews = () => {
    const { id } = useParams();
    const data = useLoaderData();

    const [catagoryCart, setCatagoryCart] = useState([]);

    // console.log(data)
    useEffect(() => {

        if (id == 0) {
            setCatagoryCart(data)
            return;
        }
        if (id == 1) {
            const filteredNews = data.filter(d => d.others.is_today_pick === true);
            setCatagoryCart(filteredNews);
            return;

        }

        const filteredNews = data.filter(d => d.category_id == id);
        setCatagoryCart(filteredNews);
    }, [id, data])

    // console.log(catagoryCart)

    return (
        <div>
            <h1 className='font-bold'>Dragon News Home </h1>
            <div className='grid grid-cols-1 gap-5'>
                {
                    catagoryCart.map(news =>
                        <NewsCard
                            key={news.id}
                            news={news}
                        ></NewsCard>)
                }
            </div>
        </div>
    );
};

export default HomeNews;