
// import { useQuery } from '@tanstack/react-query';
// import axios from 'axios';
// import React from 'react';
// import { motion } from 'framer-motion';
// import { useNavigate } from 'react-router-dom';

// export default function TopProsucts() {

//   const navigate=  useNavigate()

//   async function getAllProducts() {
//     const res = await axios.get("https://dummyjson.com/products");
//     return res.data;
//   }

//   const { data, isLoading } = useQuery({
//     queryKey: ['allProducts'],
//     queryFn: getAllProducts
//   });


//   // =========================
//   // Container Animation
//   // =========================

//   const containerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.18
//       }
//     }
//   };


//   // =========================
//   // Card Animation
//   // =========================

//   const cardVariants = {
//     hidden: {
//       opacity: 0,
//       y: 70
//     },

//     visible: {
//       opacity: 1,
//       y: 0,

//       transition: {
//         duration: 0.7,
//         ease: "easeOut"
//       }
//     }
//   };


//   return (
//     <section className="py-5 ">

//       <div className="container py-4">


//         <motion.div
//           initial={{
//             opacity: 0,
//             y: -30
//           }}

//           whileInView={{
//             opacity: 1,
//             y: 0
//           }}

//           viewport={{
//             once: true
//           }}

//           transition={{
//             duration: 0.6
//           }}

//           className="d-flex justify-content-between align-items-end mb-5"
//         >

//           <div>

//             <p
//               className="text-success fw-semibold mb-2"
//               style={{
//                 letterSpacing: "2px",
//                 fontSize: "13px"
//               }}
//             >
//               OUR COLLECTION
//             </p>


//             <h2
//               className="fw-bold mb-2"
//               style={{
//                 fontSize: "42px",
//                 letterSpacing: "-1px"
//               }}
//             >
//               Top Products
//             </h2>


//             <p className="text-secondary mb-0">
//               Discover products picked specially for you.
//             </p>

//           </div>


//         </motion.div>

//         <motion.div
//           className="row gx-4 gy-4 "

//           variants={containerVariants}

//           initial="hidden"

//           whileInView="visible"

//           viewport={{
//             once: true,
//             amount: 0.15
//           }}
//         >

//           {data?.products?.slice(0, 6).map((product) => (


//             <motion.div
//               key={product.id}
//               className="col-md-6 col-lg-4"
//               variants={cardVariants}
//               whileHover={{
//                 y: -8
//               }}
//               transition={{
//                 duration: 0.3
//               }}
//             >
//               <div
//                 className="position-relative bg-white rounded-4 p-2"
//                 style={{
//                   cursor: "pointer",
//                   boxShadow: "0 8px 30px rgba(0, 0, 0, 0.10)"
//                 }}
//               >

//                 <div
//                   className="position-relative overflow-hidden rounded-4 bg-light"
//                   style={{
//                     height: "100%"
//                   }}
//                 >

//                   <motion.img
//                     src={product.thumbnail}
//                     alt={product.title}
//                     className="w-100 h-100"
//                     style={{
//                       objectFit: "cover"
//                     }}
//                     whileHover={{
//                       scale: 1.07
//                     }}
//                     transition={{
//                       duration: 0.5,
//                       ease: "easeOut"
//                     }}
//                   />

//                   <div className="position-absolute top-0 start-0 m-3">
//                     <span
//                       className="badge bg-white text-dark rounded-pill px-3 py-2 shadow-sm"
//                       style={{
//                         fontSize: "12px"
//                       }}
//                     >
//                       {product.category}
//                     </span>
//                   </div>

//                   <motion.button
//                     className="position-absolute bottom-0 end-0 m-3 border-0 rounded-circle bg-dark text-white d-flex align-items-center justify-content-center"
//                     style={{
//                       width: "48px",
//                       height: "48px",
//                       fontSize: "24px"
//                     }}
//                     whileHover={{
//                       scale: 1.1
//                     }}
//                   >
//                     +
//                   </motion.button>

//                 </div>

//                 <div className="pt-3 px-2 pb-3">

//                   <div className="d-flex align-items-center gap-2 mb-2">

//                     <span
//                       className="text-warning"
//                       style={{
//                         fontSize: "14px"
//                       }}
//                     >
//                       ★★★★★
//                     </span>

//                     <small className="text-secondary">
//                       {product.rating}
//                     </small>

//                   </div>

//                   <h5
//                     className="fw-semibold text-dark mb-2"
//                     style={{
//                       fontSize: "18px"
//                     }}
//                   >
//                     {product.title}
//                   </h5>

//                   <span
//                     className="fw-bold text-success"
//                     style={{
//                       fontSize: "20px"
//                     }}
//                   >
//                     ${product.price}
//                   </span>

//                 </div>

//               </div>
//             </motion.div>

//           ))}

//         </motion.div>

//               <div className="  d-flex justify-content-end mt-5">
//                 <button
//             className="view-all-btn btn-products"
//             onClick={() => navigate("/allproducts")}
//           >
//             View All <span>→</span>
//           </button>
//           </div>

//       </div>

//     </section>
//   );
// }

// *************

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './TopProducts.css'; 

export default function TopProducts() {
  const navigate = useNavigate();

  async function getAllProducts() {
    const res = await axios.get('https://dummyjson.com/products');
    return res.data;
  }

  const { data, isLoading } = useQuery({
    queryKey: ['allProducts'],
    queryFn: getAllProducts,
  });


  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.18 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 70 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-5">
      <div className="container py-4">
      
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="d-flex justify-content-between align-items-end mb-5 flex-wrap"
        >
          <div>
            <p className="text-success fw-semibold mb-2" style={{ letterSpacing: '2px', fontSize: '13px' }}>
              OUR COLLECTION
            </p>
            <h2 className="fw-bold mb-2" style={{ fontSize: '42px', letterSpacing: '-1px' }}>
              Top Products
            </h2>
            <p className="text-secondary mb-0">Discover products picked specially for you.</p>
          </div>
          <span className="badge bg-success bg-opacity-10 text-success px-4 py-2 rounded-pill">
            ✨ New
          </span>
        </motion.div>


        <motion.div
          className="row gx-4 gy-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          {data?.products?.slice(0, 6).map((product) => (
            <motion.div
              key={product.id}
              className="col-md-6 col-lg-4"
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              onClick={() => {
                    navigate(`/showproductdeatails/${product.id}`)
                  }}
            >
              <div
                className="position-relative bg-white rounded-4 p-2"
                style={{ cursor: 'pointer', boxShadow: '0 8px 30px rgba(0,0,0,0.10)' }}
              >
                <div className="position-relative overflow-hidden rounded-4 bg-light" style={{ height: '100%' }}>
                  <motion.img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                    whileHover={{ scale: 1.07 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                  <div className="position-absolute top-0 start-0 m-3">
                    <span className="badge bg-white text-dark rounded-pill px-3 py-2 shadow-sm" style={{ fontSize: '12px' }}>
                      {product.category}
                    </span>
                  </div>
                  <motion.button
                    className="position-absolute bottom-0 end-0 m-3 border-0 rounded-circle bg-dark text-white d-flex align-items-center justify-content-center"
                    style={{ width: '48px', height: '48px', fontSize: '24px' }}
                    whileHover={{ scale: 1.1 }}
                  >
                    +
                  </motion.button>
                </div>
                <div className="pt-3 px-2 pb-3">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="text-warning" style={{ fontSize: '14px' }}>★★★★★</span>
                    <small className="text-secondary">{product.rating}</small>
                  </div>
                  <h5 className="fw-semibold text-dark mb-2" style={{ fontSize: '18px' }}>
                    {product.title}
                  </h5>
                  <span className="fw-bold text-success" style={{ fontSize: '20px' }}>
                    ${product.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="d-flex justify-content-end mt-5">
          <button
            className="custom-btn"   
            onClick={() => navigate('/allproducts')}
          >
            View All <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}