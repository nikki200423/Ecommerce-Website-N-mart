
import React , {useState} from "react";
import { fridgeData } from "../data/fridge";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Fridgepage = () =>{


        const [selectedProduct, setselectedProduct] = useState([])
        const companyHandler=(mango)=>{
        if (selectedProduct.includes(mango)){    
            setselectedProduct(selectedProduct.filter(item => item !== mango))
        }else{
            setselectedProduct([...selectedProduct,mango])
        }
    }
        const filterdProduct = selectedProduct.length === 0?
            fridgeData: fridgeData.filter((orange)=>selectedProduct.includes(orange.brand))
    

    return(
        <>
        <Navbar/>
        <div className="fullpage">
                    <div className="pro-selected">
                        {fridgeData.map((phone)=>{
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
                    <Link to={`/fridge/${item.id}`}>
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

export default Fridgepage