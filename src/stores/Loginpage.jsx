import React from 'react'
import FaRegUser from '@meronex/icons/fa/FaRegUser';

const Loginpage = () => {
    return (
        <>
        <div className='back'>
            <h2>WELCOME TO </h2><br/><h3>N-MART</h3> 
        </div>

       <div className='login-page'>
        <FaRegUser className='icon-4'/>
        <h2 className='txt-login'>Login</h2>
        <input  className='txt-input' id='txt-1' type='text' placeholder='Email@gmail.com'/>
        <h2 className='txt-pass'>Password</h2>
        <input className='txt-input' id='txt-2' type='text'/>
        <button className='btn-sub'>SUBMIT</button>
       </div>
        </> 
    )
}


export default Loginpage
