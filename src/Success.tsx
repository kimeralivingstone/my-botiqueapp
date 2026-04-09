import { useState, useEffect } from "react";
import Theshop from "./Theshop";
import "./Success.scss";
import { Link } from "react-router-dom";
import Header  from "./Header";
interface Product {
  title: string;
  id: number;
  price: number;
  description: string;
  category: {
      id: number,
      name: string,
      slug: string,
      image: string,
      creationAt: string,
      updatedAt:string 
  }
  
  rating: object;
}
function Success() {
  const [data, setData] = useState<Product[]>([]);
  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);
  console.log(data);
  return (
    <div className="brown">
        {/* <Header/> */}
      <p>Shopping curt</p>
      <ul className="kampala">
        {data.map((item: Product) => (
          <li key={item.id}>
            <Link to={`/product/${item.id}`}>
              {/* {item.title} */}
              <Theshop image={item.category.image} title={item.title} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Success;
