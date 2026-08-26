import React from 'react'
import { useCategories } from '../Features/Home/hooks/homeHooks'
import { useNavigate } from 'react-router-dom'
import { categories } from './../Features/Category/CategoriesItems';
export default function AllCategories() {
  const { data, isLoading } = useCategories()
  const navigate = useNavigate()



  return <>
    <div className="allcategories bg-light">
      <div className=" mt-5 bg-white    py-5 container px-5">
        <span
          className='pt-2 pb-3 ms-1 fs-2 fw-medium  border-bottom border-4 border-info rounded-2'>
          All Categories
        </span>
        {/* categories */}

        {/* <div className="row mt-5 py-3 gy-4 ">
          {categories?.map((category) => <div className="col-md-4 col-lg-3">
            <div className=" d-flex flex-column align-items-center justify-content-center">

              <div
                style={{
                  cursor: "pointer",
                  backgroundImage: `url(${category.image})`

                }}
                onClick={() => {
                  navigate(`/details/${category.name}`)
                }}

                className="myCategory  bg-white rounded-circle d-flex justify-content-center align-items-center "
              >
              </div>

              <p className='fs-5 fw-semibold mt-2'> {category.name}</p>
            </div>


          </div>)}


        </div> */}

        {/* {categories}******************** */}
                <div className="row g-4 mt-5 py-3 gy-4 ">
        
                  {categories.map((category) => (
        
                    <div
                      className="col-6 col-md-4 col-lg-3"
                      key={category.name}
                    >
        
                      <div
                        className="category-card"
                        onClick={() => navigate(`/details/${category.name}`)}
                      >
        
                        <div
                          className="category-image"
                          style={{
                            backgroundImage: `url(${category.image})`
                          }}
                        >
                          <div className="category-overlay">
                            <span>Explore</span>
                          </div>
                        </div>
        
                        <p className="category-name">
                          {category.name}
                        </p>
        
                      </div>
        
                    </div>
        
                  ))}
        
                </div>

      </div>
    </div>

  </>
}
