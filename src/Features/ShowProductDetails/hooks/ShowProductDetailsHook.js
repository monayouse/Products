import { useQuery } from "@tanstack/react-query";
import { getProductDetails } from "../api/ShowProductDetailsApi";

export const useProductDetails = (id) => {
 return useQuery({
    queryKey: ['productDetails'],
    queryFn: ()=> getProductDetails(id)
    });
  };