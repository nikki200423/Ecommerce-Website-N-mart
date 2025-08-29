import React from 'react'
import { Link } from 'react-router-dom'
import BiSearchAlt from '@meronex/icons/bi/BiSearchAlt';
import RiShoppingCartLine from '@meronex/icons/ri/RiShoppingCartLine';
import VscAccount from '@meronex/icons/vsc/VscAccount';
import Logo from './logo.png'
const Navbar = () => {
    return (
        <>
        <div className='navSection'>
            <Link to='/' className="custom-link">
                 <div className="title" id='Logo'>
                    <img src={Logo} width='120px'/>
                 </div>
            </Link>
            <div className='search'>
                <input type='text' placeholder='Search....'/>
                <BiSearchAlt className="icon-1"/>
            </div>
           
            <div className='user'>
                 <Link to='/sign'> 
                <div className='user-details' id='sign'>
                    <VscAccount className="icon-3"/>
                    <h3 id='sign1'>SignIN</h3>
                </div></Link>
                <Link to='/cart'>
                <div className='cart' id='Cart'>
                    <RiShoppingCartLine className="icon-2"/>
                </div>
                </Link>
            </div>  
        </div>
        <div className='subMenu'>
            <ul>
                <Link to='/mobile'><li>Mobiles</li></Link>
                <Link to='/comp'><li>Computers</li></Link>
                <Link to='/watch'><li>Watches</li></Link>
                <Link to='/men'><li>Men Fashion</li></Link>
                <Link to='/woman'><li>Women Wear</li></Link>
                <Link to='/tv'><li>Tv</li></Link>
                <Link to='/speaker'><li>Speaker</li></Link>
                <Link to='/kitchen'><li>Kitchen</li></Link>
                <Link to='/fridge'><li>Fridge</li></Link>
                <Link to='/furniture'><li>Furniture</li></Link>
                <Link to='/book'><li>Book</li></Link>
                <Link to='/ac'><li>AC</li></Link>
            </ul>
        </div>
        </>
    )
}

export default Navbar