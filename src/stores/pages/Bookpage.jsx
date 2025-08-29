
import React, {useState} from "react";
import { booksData } from "../data/books";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";


const  Bookpage = () =>{
    const [selectedProduct, setselectedProduct] = useState([])
            const companyHandler=(mango)=>{
            if (selectedProduct.includes(mango)){    
                setselectedProduct(selectedProduct.filter(item => item !== mango))
            }else{
                setselectedProduct([...selectedProduct,mango])
            }
        }
            const filterdProduct = selectedProduct.length === 0?
                booksData : booksData.filter((orange)=>selectedProduct.includes(orange.category))

    return(
        <>
        <Navbar/>
        <div className="fullpage">
                            <div className="pro-selected">
                                {booksData.map((phone)=>{
                            return(
                                <div className="pro-input">
                                    <label>
                                        <input  id="input" type="checkbox"
                                        checked = {selectedProduct.includes(phone.category)}
                                        onChange={()=>companyHandler(phone.category)}
                                        />
                                        {phone.category}
                                    </label>
                                </div>    
                            )
                        })}
                
                        </div>
        <div className="pageSection">
            {filterdProduct.map((item)=>{
                return(
                <div>
                    <Link to={`/book/${item.id}`}>
                    <div className="pageImg">
                        <img  className="book-img"src={item.image} alt="/" />
                    </div>
                    </Link>
                    <div className="proModel">
                        {item.category}, {item.title}, <br/>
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

export default Bookpage