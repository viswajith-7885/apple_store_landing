import React, { useEffect, useRef } from 'react'

function Hero() {
    const videoRef = useRef();
    useEffect(() => {
        if (videoRef.current) videoRef.current.playbackRate = 2;
    }, [])

    return (
        <section id='hero'>
            <div>
                <h1>Mac book pro</h1>
                <img src="/title.png" alt="Mack book title" />
                <video ref={videoRef} src='/videos/hero.mp4' autoPlay muted playsInline />

                <button>Buy</button>
                <p>From $1599 or $133/mon for 12 months</p>
            </div>
        </section>
    )
}

export default Hero
