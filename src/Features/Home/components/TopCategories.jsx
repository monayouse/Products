import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useCategories } from '../hooks/homeHooks';
import { useNavigate } from 'react-router-dom';
import { categories } from '../../Category/CategoriesItems';

// export default function TopCategories() {

//  const {data , isLoading} = useCategories()
//   const navigate =    useNavigate()



//   return <>
//     <div className="topCatigores bg-light py-2 ">
//       <div className=" mt-5  bg-white  py-3 container">
//           <span
//           className='pt-2 pb-3 ms-1 fs-2 fw-medium  border-bottom border-4 border-info rounded-2'>
//           Shop From  Top Categores
//         </span>
//         {/* categories */}

//         <div className="row mt-5 py-3">
//           <div className="viewall d-flex justify-content-end mb-4">
//               <button
//                className='btn btn-outline-info'
//                onClick={()=>{
//                 navigate("/allcategories")
//                }}
//                >
//                 view all</button>
//             </div>
//           {categories?.slice(0,6).map( (category) => <div className="col-md-2">
//             <div className=" d-flex flex-column align-items-center justify-content-center">

//             <div
//             style={{cursor:"pointer",
//               backgroundImage: `url(${category.image})`
//             }} 
//             onClick={()=>{
//               navigate(`/details/${category.name}`)
//             }}
//               className="myCategory   bg-white rounded-circle d-flex justify-content-center align-items-center "
//             >
//             </div>
//               <p className='fs-5 fw-semibold'> {category.name}</p>
// </div>
//           </div> )}
          
    
//         </div>

//       </div>
//     </div>
//   </>
// }

// *****************************

export default function TopCategories() {

  const { data, isLoading } = useCategories();
  const navigate = useNavigate();

  return (
    <section className="topCategories py-5">

      <div className="container">

        <div className="categories-header d-flex justify-content-between align-items-end mb-5">

          <div>
            <p className="text-info fw-semibold mb-1">
              Explore
            </p>

            <h2 className="fw-bold mb-0">
              Shop From Top Categories
            </h2>
          </div>

          

        </div>


        {/* my Categories */}
        <div className="row g-4">

          {categories?.slice(0, 6).map((category) => (

            <div
              className="col-6 col-md-4 col-lg-2"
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
          
          <div className="  d-flex justify-content-end mt-5">
                <button
            className="view-all-btn"
            onClick={() => navigate("/allcategories")}
          >
            View All <span>→</span>
          </button>
          </div>

      </div>

    </section>
  );
}