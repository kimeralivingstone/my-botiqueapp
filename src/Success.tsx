import { useState, useEffect } from "react";
import Theshop from "./Theshop";
import "./Success.scss";
import { Link } from "react-router-dom";
import Header from "./Header";
import Car from "./Car";
 export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: {
    id: number;
    name: string;
    slug: string;
    image: string;
    creationAt: string;
    updatedAt: string;
  };
  images: any;
}
function Success() {
  const [data, setData] = useState<Product[]>([]);
  useEffect(() => {
    fetch(`http://localhost:3000/products`)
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
            <Link to={`/products/${item.id}`}>
              {/* {item.title} */}
              {/* <Theshop image={item.category.image} title={item.title} /> */}
              <Car
              id={item.id}
                leftImg={item.images[0]}
                rightImg={item.images[1]}
                centreImg={item.images[2]}
                fourthImg={item.images[0]}
                title={item.title}
                description={item.description}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Success;
