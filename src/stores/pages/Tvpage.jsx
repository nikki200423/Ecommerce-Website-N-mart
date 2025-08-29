import React, {useState} from "react";
import { tvData } from "../data/tv";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Tvpage = () =>{
        const [selectedProduct, setselectedProduct] = useState([])
        const companyHandler=(mango)=>{
        if (selectedProduct.includes(mango)){    
            setselectedProduct(selectedProduct.filter(item => item !== mango))
        }else{
            setselectedProduct([...selectedProduct,mango])
        }
    }
        const filterdProduct = selectedProduct.length === 0?
            tvData : tvData.filter((orange)=>selectedProduct.includes(orange.brand))
    
    
    return(
        <>
        <Navbar/>
        <div className="fullpage">
                    <div className="pro-selected">
                        {tvData.map((phone)=>{
                    return(
                        <div className="pro-input">
                            <label>
                                <input  id="input" type="checkbox"
                                checked = {selectedProduct.includes(phone.brand)}
                                onChange={()=>companyHandler(phone.brand)}
                                />
                                {phone.brand}
                            </label>
                        </div>    
                    )
                })}
        
                </div>
        <div className="pageSection">
            {filterdProduct.map((item)=>{
                return(
                <div>
                    <Link to={`/tv/${item.id}`}>
                    <div className="pageImg">
                        <img src={item.image} alt="/" />
                    </div>
                    </Link>
                    <div className="proModel">
                        {item.brand}, {item.model}, <br/>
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

export default Tvpage