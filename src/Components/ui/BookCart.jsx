import React from 'react';
import { FaRegStar } from 'react-icons/fa';
import { Link } from 'react-router';

const BookCart = ({books, ind}) => {
    return (
        <div>
            <Link to={`/bookDetailes/:${books.bookId}`} key={ind} className="card bg-base-100 shadow-sm">
                            <figure className='bg-zinc-100 m-8'>
                                <img
                                    src={books.image} className='p-6 rounded-2xl h-[250px]'
                                    alt={books.bookName} />
                            </figure>
                            <div className="card-body">

                                <div className='flex items-center gap-2'>

                                    {
                                        books.tags.map((tags , ind) => {
                                            return (<div key={ind} className="badge text-green-500 bg-green-100 ">{books.tags}</div>)

                                        })
                                    }
                                </div>

                                <h2 className="card-title text-2xl font-bold">
                                    {books.bookName}
                                </h2>
                                <p className=' font-medium'>By: {books.author}</p>
                                <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4 text-xl">
                                    <div className="font-semibold">{books.category} </div>
                                    <div className="font-semibold flex items-center gap-3"> {books.rating} <FaRegStar />
                                    </div>
                                </div>
                            </div>
                        </Link>
        </div>
    );
};

export default BookCart;