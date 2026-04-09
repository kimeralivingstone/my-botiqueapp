import img from "./assets/perfume-6899766_1280.jpg";
import "./Car.scss"
function Car() {
    return (
    <div className="motor">
        <h2>The shop</h2>
        <div className="left"><img src={img} alt="left" className="kenya"/></div>
        <div className="right"><img src={img} alt="right" className="kenya"/></div>
        <div className="center"><img src={img} alt="center" className="kenya"/></div>
    </div>)
}
export default Car;