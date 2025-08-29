import React from 'react'
import { booksData} from '../data/books'

const Book =() => {
    const firstFiveImages = booksData.slice(0,5)

    return (
        <>
        <div className='proTitle'>
        <h2>Books</h2>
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

export default Book
