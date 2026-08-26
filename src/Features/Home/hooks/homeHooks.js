import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "../api/homeApi";

export const useCategories = () => {
 return useQuery({
    queryKey: ['allCategories'],
    queryFn: getAllCategories
    });
  };