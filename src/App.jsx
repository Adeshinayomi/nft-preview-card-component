import { useState } from 'react'
import cardImage from './assets/images/image-equilibrium.jpg'
import avatar from './assets/images/image-avatar.png'
import ethereum from './assets/images/icon-ethereum.svg'
import clock from './assets/images/icon-clock.svg'
import view from './assets/images/icon-view.svg'
import './App.css'

function App() {
  const [hide,setHidden]=useState(false)
  const toggle=()=>{
    if(hide){
      setHidden(false)
    }else{
      setHidden(true)
    }
  }
  return (
    <section className='w-full h-[100vh] md:w-1/2 md:mx-auto grid items-center px-4'>
      <div className='grid items-center bg-Blue950 p-6 rounded-lg gap-4 md:w-1/2 md:mx-auto'>
        <div className='relative' onClick={toggle}>
          <div className={` absolute top-0 w-full h-full bg-Cyan401 rounded-lg ${ hide ?'flex':'hidden'}`}></div>
          <img src={cardImage} alt="card-image" className='rounded-xl'/>
          <img src={view} alt="view-icon" className={`absolute top-[8rem] md:top-[6.5rem] md:left-[6.5rem] left-[8.5rem] ${hide?'flex':'hidden'}`}/>
        </div>
        <div className='grid gap-5'>
          <h1 className='text-White text-2xl font-medium hover:text-Cyan400 cursor-pointer'>Equilibrium #3429</h1>
          <p className='text-Blue500 '>Our Equilibrium collection promotes balance and calm.</p>
          <div className='flex justify-between'>
            <p className='flex h-fit gap-2'>
              <img src={ethereum} alt="etheruem" width={13}/>
              <span className='text-White text-Cyan400 text-lg font-medium'>0.041 ETH</span>
            </p>
            <p className='flex h-fit items-center justify-center gap-2'>
              <img src={clock} alt="clock" width={20}/>
              <span className='text-White text-Blue500 text-md'>3 days left</span>
            </p>
          </div>
          <hr />
        </div>
        <div className='flex gap-2'>
          <img src={avatar} alt="avatar" width={30}/>
          <p className='text-Blue500 text-lg'>Creation of <span className='text-White hover:text-Cyan400 cursor-pointer'>Jules Wyvern</span></p>
        </div>
      </div>
    </section>
    
  )
}

export default App
