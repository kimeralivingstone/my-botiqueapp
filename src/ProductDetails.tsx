import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./productDetails.scss";
import { Button } from "@carbon/react";
import { Product } from "./Success";

function ProductDetails() {
  const [cart, setCart] = useState<Product[]>([]);
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;
  function addItem(newItem: Product) {
    // 1. Get existing data
     const stored = localStorage.getItem("items");
      // 2. Convert back to array or start empty
       const items: Product[] = stored ? JSON.parse(stored) : [];
        // 3. Add new item 
        items.push(newItem); 
        // // 4. Save back to localStorage 
         localStorage.setItem("items", JSON.stringify(items));}

  // How to go through whats in local storage
  console.log(localStorage.getItem("phone"));
  return (
    <div className="productPage">
      <div className="leftblock">
        <img className="productImg" src={product.images[1]} alt="myImg" />
      </div>

      <div className="rightblock">
        <h2 className="productTitle">{product.title}</h2>
        <p className="productDesc">{product.description}</p>
        <h3 className="prouctPrice">${product.price}</h3>
        <Button kind="primary" onClick={() => AddItem(product)}>
          {" "}
          Add Item{" "}
        </Button>
      </div>
    </div>
  );
}
export default ProductDetails;
