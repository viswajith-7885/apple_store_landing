import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProduvtViewer from './components/ProduvtViewer'
import gsap from 'gsap'
import { ScrollTrigger,SplitText } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

function App() {
  return (
    <main>
      <Navbar/>
      <Hero/>
      <ProduvtViewer/>
    </main>
  )
}

export default App