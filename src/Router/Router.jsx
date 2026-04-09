import { createBrowserRouter } from "react-router";
import Books from "../Components/Pages/Books/Books";
import Home from "../Components/Pages/Home/Home";
import MainLayout from "../Layout/MainLayout";
import ErrorPage from "../ErrorPage/ErrorPage";
import Bookdetails from "../Components/Pages/BookDetails/Bookdetails";

export const router = createBrowserRouter([

  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true, Component: Home
      },
      {
        path: "/books",
        Component: Books
      },
      {
        path: "/bookDetailes/:bookId",
        Component: Bookdetails,
        loader: () => fetch("/booksData.json")
      }
    ],

    errorElement: <ErrorPage />
  },

]);