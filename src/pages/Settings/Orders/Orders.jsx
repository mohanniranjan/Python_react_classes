import React from "react";
import { useLocation } from "react-router-dom";

function Orders() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const category = queryParams.get("category");
  const color = queryParams.get("color");
  return (
    <>
      <h1>Orders  : {category} {color}</h1>
    </>
  );
}

export default Orders;
