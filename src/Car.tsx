
import img from "./assets/perfume-6899766_1280.jpg";
import "./Car.scss"
type CarProps = {
    id: number;
    leftImg: string;
    rightImg: string;
    centreImg: string;
    fourthImg: string;
    title: string;
    description: string;
}
function Car({leftImg,rightImg,centreImg,fourthImg,title,description}: CarProps) {
    
    return (
    <div className="motor">
        <h3>{title}</h3>
        <div className="left"><img src={leftImg} alt="left" className="kenya"/></div>
        <div className="right"><img src={rightImg} alt="right" className="kenya"/></div>
        <div className="center"><img src={centreImg} alt="center" className="kenya"/></div>
        <div className="fourth"><img src={fourthImg} alt="fourth" className="kenya"/></div>
        
        {/* <div className="lower"><img src={img} alt="low" className="kemya"/></div> */}
    </div>)
}
export default Car;