import React, { useContext } from 'react'
import video from '../assets/HeaderVideo.mp4'
import { AppContext } from '../context/AppContext';

const Header = () => {

  const { removeBg } = useContext(AppContext);

  return (
    <div className="flex items-center justify-between max-sm:flex-col-reverse gap-y-10 px-4 mb-14 mt-10 lg:px-44 sm:mt-20">
      {/* Left Side */}
      <div>
        <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
          Remove the
          <br className="max-md:hidden" />
          <span className="bg-linear-to-r font-rubik from-blue-600 to-fuchsia-300 bg-clip-text text-transparent ">
            background
          </span>{" "}
          from
          <br className="max-md:hidden" />
          images for free
        </h1>
        <p className="my-6 text-[15px] text-white w-[90%] ">
          Instantly remove backgrounds from images with our free, easy-to-use
          tool, enhancing your creativity and making your visuals stand out.
          <br className="max-sm:hidden" />
          Whether for personal projects or professional use, our service is
          designed to deliver high-quality results quickly and efficiently.
        </p>
        <div>
          <input onChange={e => removeBg(e.target.files[0])} type="file" id="upload1" accept="image/*" hidden />
          <label
            className="inline-flex gap-3 px-8 py-3.5 md:px-6 md:py-2.5 rounded-full cursor-pointer bg-linear-to-r from-blue-600 to-fuchsia-500 m-auto hover:scale-105 transition-all duration-700 text-white"
            htmlFor="upload1"
          >
            <span>Upload Image</span>
          </label>
        </div>
      </div>
      <div className="w-full max-w-lg">
        <video
          className="rounded-3xl shadow-2xl"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  ); 
}

export default Header