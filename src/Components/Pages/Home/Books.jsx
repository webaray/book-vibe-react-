import React, { use } from 'react';

import BookCart from '../../ui/BookCart';

const booksPromise = fetch('/booksData.json').then(res => res.json())

const Books = () => {
    const books = use(booksPromise);
    console.log(books);
    return (
        <div className='my-12 container mx-auto'>
            <h2 className='font-bold text-3xl text-center'>Books</h2>

            <div className='grid lg:grid-cols-3 md:grid-cols-2 mt-10 gap-6'>

            {
                books.map((books,) => {
                    return (
                        <BookCart books={books}/>
                    )
                })
            }
            </div>

        </div>
    );
};

export default Books;