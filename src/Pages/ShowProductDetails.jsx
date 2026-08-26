import React from 'react'
import { useParams } from 'react-router-dom';
import ProductDetails from '../Features/ShowProductDetails/components/ProductDetails';

export default function ShowProductDetails() {

    const { id } = useParams()


  return <>
  
  <ProductDetails id={id} />
  
  </>
}
