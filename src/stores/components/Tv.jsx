import React from 'react'
import { tvData} from '../data/tv'

const  Tv =() => {
    const firstFiveImages = tvData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>Tv</h2>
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

export default Tv
