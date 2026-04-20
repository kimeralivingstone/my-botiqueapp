import wellness from "./assets/perfume-6899766_1280.jpg"
import "./Theshop.scss"
import Car from "./Car";
function Theshop( {image, title} : {image:string, title:string}) {
  return <>

  <div className="wellness" >
    <h3>{title}</h3>
    
    
    {/* <Car/> */}
    <button>Shop Now</button>
  </div>
  </>;
}
export default Theshop;
