import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router-dom'

export default function Details() {

    const { categoryName } = useParams()
    //  console.log(categoryName);

    async function getAllCategoriesByName() {

        const res = await axios.get(`https://dummyjson.com/products/category/${categoryName}`);
        console.log(res.data);

        return res.data;

    }

    const { data } = useQuery({
        queryKey: ['allCategoriesByName'],
        queryFn: getAllCategoriesByName
    });


    // return <>

    //     <div className="details  mt-5">
    //         <div className="container  ">
    //             <div className="row  gy-4 mt-5">
    //                 {data?.products.map((category)=>   <div className="col-md-3 rounded-4 ">
    //                     <div className="bg-light rounded-4 ">
    //                         <div className="detimg ">
    //                             <img src={category.thumbnail} alt="" />
    //                         </div>
    //                         <div className="img-details  ps-3 pb-4">
    //                             <p className=' fs-5 fw-bold m-1'>{category.title}</p>
    //                             <p className='fs-5  '>Category : {category.category}</p>
    //                             <p className='text-success fs-4'>Price : {category.price}</p>
    //                         </div>
    //                     </div>
    //                 </div> )}
                   

    //             </div>
             
    //         </div>

    //     </div>


    // </>

    return (
  <>
    <div className="details bg-light min-vh-100 py-5">

      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">

          <p className="text-info fw-semibold mb-2">
            Explore Our Collection
          </p>

          <h1 className="fw-bold display-5 mb-3 text-capitalize">
            {categoryName}
          </h1>

          <p className="text-secondary fs-5">
            Discover our products in this category
          </p>

        </div>


        {/* Products */}
        <div className="row g-4">

          {data?.products?.length > 0 ? (

            data.products.map((category) => (

              <div
                key={category.id}
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
              >

                <div
                  className="card h-100 border-0 rounded-4 shadow-sm overflow-hidden"
                >

                  {/* Image */}
                  <div className="ratio ratio-1x1 bg-white">

                    <img
                      src={category.thumbnail}
                      alt={category.title}
                      className="card-img-top object-fit-cover p-3"
                    />

                  </div>


                  {/* Details */}
                  <div className="card-body d-flex flex-column">

                    {/* Category */}
                    <span className="badge text-bg-info align-self-start mb-3 px-3 py-2">
                      {category.category}
                    </span>


                    {/* Title */}
                    <h5 className="card-title fw-bold text-dark">
                      {category.title}
                    </h5>


                    {/* Bottom */}
                    <div className="mt-auto d-flex justify-content-between align-items-center">

                      <div>

                        <small className="text-secondary d-block">
                          Price
                        </small>

                        <span className="fs-4 fw-bold text-success">
                          ${category.price}
                        </span>

                      </div>
                   

                    </div>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="text-center py-5">

            

              <h2 className="fw-bold">
                No Products Found
              </h2>

              <p className="text-secondary">
                There are no products in this category.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  </>
);
}
