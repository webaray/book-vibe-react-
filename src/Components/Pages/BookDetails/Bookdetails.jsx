import React, { use } from 'react';
import { useLoaderData, useParams } from 'react-router';

// const booksPromise = fetch('/booksData.json').then(res => res.json())

const Bookdetails = () => {

    // const books = use(booksPromise);

    const {bookId} = useParams()
    console.log(bookId, "bookId");

     const books = useLoaderData();

    console.log(books, "books");
    const expectedBook = books.find((book) => book.bookId == bookId);
    console.log(expectedBook);
    return (
        <div>
            Book Details
        </div>
    );
};

export default Bookdetails;