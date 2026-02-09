import React from 'react'
import { navlinks } from '../constants'
navlinks
function Navbar() {
  return (
   <header>
    <nav>
        <img src="/logo.svg" alt="apple logo" />
        <ul>
            {navlinks.map((e)=>(
                <li key={e.label}>{e.label}</li>
            ))}
        </ul>
        <div className='flex-center gap-3'>
            <button>
                <img src="/search.svg" alt="search" />
            </button>
            <button>
                <img src="/cart.svg" alt="cart" />
            </button>
        </div>
    </nav>
   </header>
  )
}

export default Navbar
