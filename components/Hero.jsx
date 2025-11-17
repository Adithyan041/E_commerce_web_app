import React from 'react'
import BackgroundVideo from "../assets/Backgroundvideo.mp4";
const Hero = () => {
  return (
    <div className="w-full max-w-8xl bg-white rounded-xl overflow-hidden shadow-xl mt-8 relative">
      <video
        src={BackgroundVideo}
        autoPlay
        loop
        muted
        className="w-full h-[400px] object-cover"
      />
      <div className="absolute inset-0 flex justify-center items-center">
        <h1
          className="text-white text-1xl md:text-xl font-bold tracking-widest text-center drop-shadow-lg"
          style={{ fontFamily: "Orbitron" }}
        >
          Welcome to SHREX Fashion
        </h1>
      </div>
    </div>
  )
}

export default Hero
