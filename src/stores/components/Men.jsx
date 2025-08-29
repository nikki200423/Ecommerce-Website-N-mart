import React from 'react'
import { menData} from '../data/men'

const  Men =() => {
    const firstFiveImages = menData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>Men</h2>
        </div>
            <div className='prosection'>
            {
                firstFiveImages.map((item)=>{
                        return(
                            <div className='imageBox'>
                                <img  className="proImage"src={item.image} />
                            </div>
                        )
                })
            }

        </div>
        </>    
    )
}

export default Men
