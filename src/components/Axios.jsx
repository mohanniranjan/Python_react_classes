import React from "react";
import { useEffect } from "react";
import axios from "axios";

function Axios() {
  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    let res = await axios.get("https://fakestoreapi.com/products");
    console.log(res.data);
    let pRes = await axios.post("https://fakestoreapi.com/products", {
      title: "Mens Casual Premium Slim Fit T-Shirts ",
      price: 22.3,
      description:
        "Slim-fitting style, contrast raglan long sleeve, t…e round neckline includes a three-button placket.",
      category: "men's clothing",
    });
    console.log("post : ", pRes.data);
     
    let uRes = await axios.put("https://fakestoreapi.com/products/1", {
      title: "Mens Casual Premium Slim Fit T-Shirts ",
      price: 22.3,
      description:
        "Slim-fitting style, contrast raglan long sleeve, t…e round neckline includes a three-button placket.",
      category: "men's clothing",
    });
    console.log("update :", uRes.data);
    let dRes = await axios.delete("https://fakestoreapi.com/products/3");
    console.log("dekete :", dRes.data);
  }

  return <div>Axios</div>;
}

export default Axios;
