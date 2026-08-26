import React from 'react'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './Layout/Layout.jsx';
import Details from './Pages/Details';
import AllProducts from './Pages/AllProducts.jsx';
import AllCategories from './Pages/AllCategories.jsx';
import ShowProductDetails from './Pages/ShowProductDetails';




const router = createHashRouter([

  {
    path: "/", element: <Layout />, children: [

      { index: true, element: <Home /> },
      { path: "/home", element: <Home /> },
      { path: "/details/:categoryName", element: <Details /> },
      { path: "allproducts", element: <AllProducts /> },
      { path: "allcategories", element: <AllCategories /> },
      { path: "showproductdeatails/:id", element: <ShowProductDetails /> },
      {
        path: "*", element: <div className="vh-100 d-flex justify-content-center align-items-center"><h1>Not found</h1></div>
      }
    ]
  }


])

export default function App() {

  let queryClient = new QueryClient({})

  return <>
    <QueryClientProvider client={queryClient}>

      <RouterProvider router={router} />
    </QueryClientProvider>

  </>
}
