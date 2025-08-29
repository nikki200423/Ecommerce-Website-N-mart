import React from 'react'
import { womanData} from '../data/woman'

const  Woman =() => {
    const firstFiveImages = womanData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>Woman</h2>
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

export default Woman
