import logo from "./assets/OIP.webp";
import "./Header.scss";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Success from "./Success";
import Result from "./Result";
import ProductDetails from "./ProductDetails";
const Header: React.FC = () => {
  return (
    <>
      {/* <div className="congo">
            <img src={logo} alt="myImage" width={10} height={10}/>
            <h1 className="title">Spectra one</h1>
        </div>
         <div className="Home">
            <Link to="/"><button className="Home2">Home</button></Link>
            <Link to="/about"><button className="About ">About</button></Link>
            <Link to= "/blog"><button className="Blog">Blog</button></Link>
            <Link to= "/contact"><button className="Contact">Contact</button></Link>
            <Link to="/get-started"><button className="GetStarted">Get Started</button></Link>
         </div> */}

      
        <BrowserRouter>
            <Link to="/"><button className="Home2">Home</button></Link>
            <Link to="/about"><button className="About ">About</button></Link>
            <Link to= "/blog"><button className="Blog">Blog</button></Link>
            <Link to= "/contact"><button className="Contact">Contact</button></Link>
            <Link to="/get-started"><button className="GetStarted">Get Started</button></Link>
        <Routes>
          <Route path="/" element={<Success/>} />
          <Route path="/products/:id" element={<ProductDetails/>} />
        </Routes>
        </BrowserRouter>
      
    </>
  );
};
export default Header;
