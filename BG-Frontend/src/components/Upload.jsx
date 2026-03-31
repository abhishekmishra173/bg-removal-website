import React from "react";
import { useContext } from "react";
import {assets} from '../assets/assets/assets'
import { AppContext } from "../context/AppContext";

const Upload = () => {
  const { removeBg } = useContext(AppContext);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("File selected:", file);
      removeBg(file); // Triggering the context function
    }
  };

  return (
    <div className="pb-16">
      <h1 className="text-center text-2xl md:text-3xl lg:text-5xl mt-4 font-semibold bg-linear-to-r from-blue-900 to-red-400 bg-clip-text text-transparent">
        See the magic. Try Now!
      </h1>
      <div className="text-center mb-22 mt-8">
        <input type="file" onChange={handleFileChange} hidden id="upload2" />
        <label
          className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full cursor-pointer bg-linear-to-r from-violet-600 to-fuchsia-500 m-auto hover:scale-105 transition-all duration-500"
          htmlFor="upload2"
        >
          <img width={20} src={assets?.upload_icon} alt="" />
          <p className="text-white text-sm">Upload your image</p>
        </label>
      </div>
    </div>
  );
};

export default Upload;
