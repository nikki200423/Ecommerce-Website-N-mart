import React from 'react'
import { acData} from '../data/ac'

const  Ac =() => {
    const firstFiveImages = acData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>AC</h2>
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

export default Ac
