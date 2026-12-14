import React from "react";
import product from "./product";

function Description() {
  return <p className="text-muted lh-base mb-0">{product.description}</p>;
}

export default Description;