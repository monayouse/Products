import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function AllProducts() {
    const [filterdData, setFilterdData] = useState([])
    const navigate = useNavigate()



    async function getAllProducts() {

        const res = await axios.get("https://dummyjson.com/products");
        console.log(res.data);
        setFilterdData(res.data.products)
        return res.data;
    }

    function searchByName(e) {
        console.log(e);
        console.log(e.target.value);

        let filterdData = data.products.filter((item) => item.title.toLowerCase().includes(e.target.value.toLowerCase()));
        setFilterdData(filterdData)
        // console.log(filterdData);

    }

 

    const { data } = useQuery({
        queryKey: ['allCategoriesByName'],
        queryFn: getAllProducts
    });


    return (
  <>
    <div className="allproducts bg-light min-vh-100 py-5">

      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <p className="text-info fw-semibold mb-2">
            Explore Our Collection
          </p>

          <h1 className="fw-bold display-5 mb-3">
            All Products
          </h1>

          <p className="text-secondary fs-5">
            Find everything you need in one place
          </p>
        </div>


        {/* Search */}
        <div className="row justify-content-center mb-5">

          <div className="col-12 col-md-8 col-lg-6">

            <div className="input-group input-group-lg shadow-sm">
              <input
                type="text"
                className="form-control border-start-0"
                onChange={searchByName}
                placeholder="Search products..."
              />

            </div>

          </div>

        </div>


        {/* Products */}
        <div className="row g-4">

          {filterdData?.length > 0 ? (

            filterdData.map((product) => (

              <div
                key={product.id}
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
              >

                <div
                  className="card h-100 border-0 rounded-4 shadow-sm overflow-hidden"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate(`/showproductdeatails/${product.id}`)
                  }}
                >

                  {/* Image */}
                  <div className="ratio ratio-1x1 bg-white">

                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="card-img-top object-fit-cover p-3"
                    />

                  </div>


                  {/* Details */}
                  <div className="card-body d-flex flex-column">

                    <span className="badge text-bg-info align-self-start mb-3 px-3 py-2">
                      {product.category}
                    </span>

                    <h5 className="card-title fw-bold text-dark">
                      {product.title}
                    </h5>

                    {/* <p className="card-text text-secondary small mb-4">
                      {product.description?.slice(0, 70)}...
                    </p> */}


                    {/* Bottom */}
                    <div className="mt-auto d-flex justify-content-between align-items-center">

                      <div>
                        <small className="text-secondary d-block">
                          Price
                        </small>

                        <span className="fs-4 fw-bold text-success">
                          ${product.price}
                        </span>
                      </div>

                      <button
                        className="btn btn-dark rounded-circle"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/showproductdeatails/${product.id}`);
                        }}
                      >
                        →
                      </button>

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
                Try searching with another product name.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  </>
)
}
