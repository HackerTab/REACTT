import React from "react";
import product from "./product";

function Price() {
  return (
    <span className="badge rounded-pill bg-primary fs-6 px-3 py-2 mb-3 d-inline-block">
      {product.price}
    </span>
  );
}

export default Price;