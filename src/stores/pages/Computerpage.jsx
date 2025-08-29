import React, {useState} from "react";
import { computerData } from "../data/computers";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Computerpage = () =>{
    const [selectedProduct, setselectedProduct] = useState([])
        const companyHandler=(mango)=>{
        if (selectedProduct.includes(mango)){    
            setselectedProduct(selectedProduct.filter(item => item !== mango))
        }else{
            setselectedProduct([...selectedProduct,mango])
        }
    }
        const filterdProduct = selectedProduct.length === 0?
            computerData : computerData.filter((orange)=>selectedProduct.includes(orange.company))
    
    return(
        <>
        <Navbar/>
        <div className="fullpage">
                    <div className="pro-selected">
                        {computerData.map((computer)=>{
                    return(
                        <div className="pro-input">
                            <label>
                                <input  id="input" type="checkbox"
                                checked = {selectedProduct.includes(computer.company)}
                                onChange={()=>companyHandler(computer.company)}
                                />
                                {computer.company}
                            </label>
                        </div>    
                    )
                })}
        
                </div>
        <div className="pageSection">
            {filterdProduct.map((item)=>{
                return(
                <div>
                    <Link to={`/comp/${item.id}`}>
                    <div className="pageImg">
                        <img src={item.image} alt="/" />
                    </div>
                    </Link>
                    <div className="proModel">
                        {item.company}, {item.model}, <br/>
                        Prise:{item.price}
                    </div>
                </div>
                )
            })}
        </div>
        </div>
        </>
    )
}

export default Computerpage