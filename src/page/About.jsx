import {Cards} from "../data/Cards"
import { useNavigate } from "react-router-dom"

const About = () => {
    let navigate=useNavigate()



    return(
        <div className="Cardlist">
            {
                Cards.map((item)=>(
                    <div className="Card" key={item.id} onClick={()=> navigate(`/card/${item.id}`)}>
                        <h1>{item.model}</h1>
                        <h2>{item.price}</h2>
                        <b>{item.pricepermonth}</b>
                        <p>{item.descripyion}</p>
                    </div>
                ))
            }
        </div>
    )
}
export default About