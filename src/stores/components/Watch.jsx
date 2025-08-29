import React from 'react'
import { watchData} from '../data/watch'

const  Watch =() => {
    const firstFiveImages = watchData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>Watches</h2>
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

export default Watch
