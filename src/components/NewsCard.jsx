import { FaShareAlt, FaEye, FaStar, FaBookmark } from "react-icons/fa";

export default function NewsCard({ news }) {
    const { title, thumbnail_url, details, author, rating, total_view } = news;

    return (
        <div className="card bg-base-100 shadow-md mt-4 ">
            <div className="flex items-center justify-between p-4 bg-base-300">
                <div className="flex gap-3 items-center">
                    <div className="avatar ">
                        <div className="w-12 rounded-full ">
                            <img src={author.img} alt={author.name} />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold">{author.name}</h3>
                        <p className="text-sm text-gray-500">
                            {author.published_date?.slice(0, 10)}
                        </p>
                    </div>
                </div>

                <button className="btn btn-ghost btn-sm rounded-full">
                    <FaBookmark></FaBookmark> <FaShareAlt />
                </button>
            </div>

            <h2 className="px-4 font-bold text-xl pb-2">{title}</h2>

            <figure>
                <img src={thumbnail_url} className="w-full h-60 object-cover" />
            </figure>

            <div className="p-4">
                <p className="text-sm text-gray-600 leading-6">
                    {details.slice(0, 120)}...
                    <span className="text-primary cursor-pointer font-semibold">
                        {" "}Read More
                    </span>
                </p>
            </div>

            <div className="flex items-center justify-between  px-4 py-3">
                <div className="flex items-center gap-2 text-orange-500">
                    <FaStar />
                    <span className="font-bold">{rating.number}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                    <FaEye />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
}
