import axios from "axios";

 export const getAllCategories = async () =>{
      const res = await axios.get(
        "https://dummyjson.com/products/category-list");

      return res.data;

  }