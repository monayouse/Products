import React from 'react'
import { useProductDetails } from '../hooks/ShowProductDetailsHook'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import avatar from "../../../../public/assets/avatar.webp"

import SliderModule from "react-slick";
import { StarIcon } from '@heroicons/react/16/solid';
import { Rate } from 'antd';

const Slider = SliderModule.default;
export default function ProductDetails({ id }) {


  


  const { data } = useProductDetails(id)
  console.log(data)

  console.log(id);
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1000,

  };




  // return <>

  //   <div className="">
  //     <div className="container ">
  //       <div className="row  gx-3 gy-3">
  //         {/* slider */}
  //         <div className="col-md-4 ">
  //           <div className="productImgs">
  //             <Slider {...settings}>
  //               {data?.images?.map((img, index) => (

  //                 <div key={index} >
  //                   <img
  //                     style={{ width: "100%", height: "400px" }}
  //                     className="slider-image"
  //                     src={img}
  //                     alt={`Slide ${index + 1}`}
  //                   />
  //                 </div>


  //               ))}
  //             </Slider>




  //           </div>
  //         </div>

  //         {/* details */}
  //         <div className="col-md-8 rounded-3 bg-light px-4 ">
  //           <div className="product-details  pt-3 ">
  //             <p className='fw-bolder fs-4'>Name : {data?.title} </p>

  //             <p className=' fs-5'> Description :  {data?.description}</p>
  //             <p className='fw-medium fs-5'>Category : {data?.category}</p>
  //             <p className='fw-medium fs-5'>Brand : {data?.brand}</p>

  //             <p className='fw-semibold fs-5'>Price : {data?.price}</p>

  //             <div className=" d-flex align-items-center mt-4 fs-4 fw-bold ">
  //               <span>Rate : </span>
  //               <span className='ms-2  '>   {data?.rating}</span>
  //               <StarIcon className='text-warning w-10 h-10 ms-2' />
  //             </div>

  //             <p className='mt-3'>
  //               {data?.tags?.map((tag, index) => <>
  //                 <span>
  //                   {tag}
  //                   {index !== data.tags.length - 1 && ", "}
  //                 </span>

  //               </>)}
  //             </p>

  //           </div>
  //         </div>
  //       </div>

  //       <h2 className='mt-5 fw-bold'>Reviews</h2>

  //       <div className="row ">
  //         <div className="col-md-7">

  //           {/* comments */}

  //           {data?.reviews?.map((comment) => <div className="comments  d-flex flex-wrap">

  //             <div className=" mt-4 mycomment  d-flex flex-column px-2 py-2  justify-content-center">


  //               <div className=" w-75">
  //                 <div className="avatar  mt-4 d-flex  align-items-center  w-50 ">
  //                   <img className='w-25' src={avatar} alt="" />
  //                   <p className='mb-0'>{comment.reviewerName}</p>
  //                 </div>

                 
  //               </div>
  //               <div className=" mt-2 d-flex flex-wrap justify-content-between  align-items-center">
  //                  <p className='p-0 mb-0'>{comment?.date.split("T")[0]}</p>
  //                 <Rate allowHalf defaultValue={comment?.rating} />

  //               </div>
                
  //               <p className='mt-3'>{comment?.comment}</p>
  //             </div>

  //           </div>)}
  //         </div>

  //       </div>
  //     </div>
  //   </div>
  // </>

  // -----------------------

  return (
  <div className="bg-light min-vh-100 py-5">

    <div className="container">

      {/* Product */}
      <div className="row g-4">

        {/* Images */}
        <div className="col-12 col-lg-5 ">

          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white ">

            <div className="p-4">

              <Slider {...settings}>
                {data?.images?.map((img, index) => (
                  <div key={index}>
                    <div className="ratio ratio-1x1">
                      <img
                        src={img}
                        alt={`Product ${index + 1}`}
                        className="img-fluid rounded-4 object-fit-cover"
                      />
                    </div>
                  </div>
                ))}
              </Slider>

            </div>

          </div>

        </div>


        {/* Details */}
        <div className="col-12 col-lg-7">

          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body p-4 p-lg-5">

              {/* Category */}
              <span className="badge text-bg-info px-3 py-2 mb-3">
                {data?.category}
              </span>


              {/* Title */}
              <h1 className="fw-bold display-6 mb-3">
                {data?.title}
              </h1>


              {/* Description */}
              <p className="text-secondary fs-5 lh-lg">
                {data?.description}
              </p>


              <hr className="my-4" />


              {/* Info */}
              <div className="row g-3">

                <div className="col-6">
                  <div className="bg-light rounded-3 p-3">
                    <small className="text-secondary d-block">
                      Brand
                    </small>

                    <span className="fw-semibold">
                      {data?.brand || "N/A"}
                    </span>
                  </div>
                </div>


                <div className="col-6">
                  <div className="bg-light rounded-3 p-3">
                    <small className="text-secondary d-block">
                      Stock
                    </small>

                    <span className="fw-semibold">
                      {data?.stock}
                    </span>
                  </div>
                </div>

              </div>


              {/* Price + Rating */}
              <div className="d-flex flex-wrap justify-content-between align-items-center mt-4">

                <div>
                  <small className="text-secondary d-block">
                    Price
                  </small>

                  <span className="text-success fw-bold fs-2">
                    ${data?.price}
                  </span>
                </div>


                <div className="text-end">

                  <small className="text-secondary d-block mb-1">
                    Rating
                  </small>

                  <div className="d-flex align-items-center gap-2">

                    <span className="fw-bold fs-5">
                      {data?.rating}
                    </span>

                    <StarIcon className="text-warning w-10 h-10" />

                  </div>

                </div>

              </div>


              {/* Tags */}
              <div className="mt-4">
{/* 
                <p className="text-secondary d-block mb-2">
                  Tags
                </p> */}

                <div className="d-flex flex-wrap gap-2">

                  {data?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="badge rounded-pill bg-light text-dark border px-3 py-2"
                    >
                      #{tag}
                    </span>
                  ))}

                </div>

              </div>


            </div>

          </div>

        </div>

      </div>


      {/* Reviews */}
      <div className="mt-5">

        <div className="d-flex align-items-center justify-content-between mb-4">

          <div>
            <p className="text-info fw-semibold mb-1">
              Customer Feedback
            </p>

            <h2 className="fw-bold mb-0">
              Reviews
            </h2>
          </div>

          <span className="badge bg-dark rounded-pill px-3 py-2">
            {data?.reviews?.length || 0} Reviews
          </span>

        </div>


        <div className="row g-4">

          {data?.reviews?.map((comment, index) => (

            <div
              className="col-md-12 col-lg-6"
              key={index}
            >

              <div className="card border-0 shadow-sm rounded-4 h-100">

                <div className="card-body p-4">

                  {/* User */}
                  <div className="d-flex align-items-center">

                    <img
                      src={avatar}
                      alt={comment.reviewerName}
                      className="rounded-circle"
                      width="50"
                      height="50"
                    />

                    <div className="ms-3">

                      <h6 className="fw-bold mb-1">
                        {comment.reviewerName}
                      </h6>

                      <small className="text-secondary">
                        {comment?.date?.split("T")[0]}
                      </small>

                    </div>

                  </div>


                  {/* Rating */}
                  <div className="mt-3">

                    <Rate
                      allowHalf
                      disabled
                      value={comment?.rating}
                    />

                  </div>


                  {/* Comment */}
                  <p className="text-secondary mt-3 mb-0 lh-lg">
                    "{comment?.comment}"
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  </div>
);
}
