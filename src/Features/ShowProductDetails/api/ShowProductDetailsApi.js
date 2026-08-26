import axios from "axios";

 export const getProductDetails = async (id) =>{
      const res = await axios.get(
        `https://dummyjson.com/products/${id}`);

      return res.data;

  }