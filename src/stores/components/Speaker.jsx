import React from 'react'
import { speakerData} from '../data/speaker'

const  Speaker =() => {
    const firstFiveImages = speakerData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>Speaker</h2>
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

export default Speaker
