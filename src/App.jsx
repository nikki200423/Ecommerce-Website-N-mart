import React from 'react'
import './App.css'


import Landingpage from './stores/pages/Landingpage'
import {Routes, Route} from 'react-router-dom'
import Mobile from './stores/pages/Mobilepage'
import Computerpage from './stores/pages/Computerpage'
import Watchpage from './stores/pages/Watchpage'
import Menpage from './stores/pages/Menpage'
import Womanpage from './stores/pages/Womanpage'
import Tvpage from './stores/pages/Tvpage'
import Speakerpage from './stores/pages/Speakerpage'
import Fridgepage from './stores/pages/Fridgepage'
import Furniturepage from './stores/pages/Furniturepage'
import Acpage from './stores/pages/Acpage'
import Kitchenpage from './stores/pages/Kitchenpage'
import Bookpage from './stores/pages/Bookpage'

import Mobilesingle from './singles/mobilesingle'
import Computersingle from './singles/Computersingle'
import Watchsingle from './singles/Watchsingle'
import Mensingle from './singles/Mensingle'
import Womansingle from './singles/Womansingle'
import Tvsingle from './singles/Tvsingile'
import Speakersingle from './singles/Speakersingle'
import Fridgesingle from './singles/Fridgesingle'
import Furnituresingle from './singles/Furnituresingle'
import Kitchensingle from './singles/Kitchensingle'
import Acsingle from './singles/Acsingle'
import Booksingle from './singles/Booksingle'

import UserCart from './stores/UserCart'
import Loginpage from './stores/Loginpage'




const  App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element = {<Landingpage/>}/>
        <Route path='/mobile' element = {<Mobile/>}/>
        <Route path='/comp' element = {<Computerpage/>}/>
        <Route path='/Watch' element = {<Watchpage/>}/>
        <Route path='/men' element = {<Menpage/>}/>
        <Route path='/woman' element = {<Womanpage/>}/>
        <Route path='/tv' element = {<Tvpage/>}/>
        <Route path='/speaker' element = {<Speakerpage/>}/>
        <Route path='/fridge' element = {<Fridgepage/>}/>
        <Route path='/furniture' element = {<Furniturepage/>}/>
        <Route path='/ac' element = {<Acpage/>}/>
        <Route path='/kitchen' element = {<Kitchenpage/>}/>
        <Route path='/book' element = {<Bookpage/>}/>


        <Route path='/mobiles/:id' element = {<Mobilesingle/>}/>
        <Route path='/comp/:id' element = {<Computersingle/>}/>
        <Route path='/watch/:id' element = {<Watchsingle/>}/>
        <Route path='men/:id' element = {<Mensingle/>}/>
        <Route path='/woman/:id' element = {<Womansingle/>}/>
        <Route path='/tv/:id' element = {<Tvsingle/>}/>
        <Route path='/speaker/:id' element = {<Speakersingle/>}/>
        <Route path='/fridge/:id' element = {<Fridgesingle/>}/>
        <Route path='/furniture/:id' element = {<Furnituresingle/>}/>
        <Route path='/kitchen/:id' element = {<Kitchensingle/>}/>
        <Route path='/ac/:id' element = {<Acsingle/>}/>
        <Route path='/book/:id' element = {<Booksingle/>}/>
        
         <Route path='/cart' element = {<UserCart/>}/>
         <Route path='/sign' element = {<Loginpage/>}/>




      </Routes>
      
    </div>
  )
}

export default App  