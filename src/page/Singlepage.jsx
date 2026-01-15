import React from "react";

import { useParams } from "react-router-dom";
import { Cards } from "../data/Cards";

const Singlepage = ()=> {
    let res = useParams()
    console.log(res);

    let Single =Cards.find((item)=> item.id==res.id)
    console.log(Single);
    
    return(
        <div>
            <h1>{Single.model}</h1>
            <h1>{Single.description}</h1>
        </div>
    )
    
}
export default Singlepage