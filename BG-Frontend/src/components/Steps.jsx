import React from "react";
import { assets } from "../assets/assets/assets";

const Steps = () => {
  return (
    <div className="mx-4 lg:mx-44 py-20">
      <h1 className="text-center text-2xl md:text-4xl mt-4 font-semibold bg-linear-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Steps to Remove Background
        <br /> from Image in Seconds
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 mt-12 xl:mt-24 justify-center">
        {/* Step 1 */}
        <div className="flex items-start gap-4 bg-white border p-7 pb-10 rounded-lg hover:scale-105 transition-all duration-500 shadow-sm">
          <img
            className="w-13 bg-linear-to-r font-rubik from-blue-700 to-fuchsia-400 rounded-xl"
            src={assets?.upload_icon}
            alt="Upload Icon"
          />
          <div>
            <p className="text-xl font-medium">Upload Image</p>
            <p className="text-sm text-black mt-1">
              Select the image you want to edit by clicking the "Upload Image"
              button. Choose a file from your device.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex items-start gap-4 bg-white border p-7 pb-10 rounded-lg hover:scale-105 transition-all duration-500 shadow-sm">
          <img
            className="w-13 bg-linear-to-r font-rubik from-blue-700 to-fuchsia-400 rounded-xl"
            src={assets?.remove_bg_icon}
            alt="Remove Background Icon"
          />
          <div>
            <p className="text-xl font-medium">Remove Background</p>
            <p className="text-sm text-black mt-1">
              Our advanced AI technology will analyze the image and remove the
              background instantly for a clean result.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex items-start gap-4 bg-white border p-7 pb-10 rounded-lg hover:scale-105 transition-all duration-500 shadow-sm">
          <img
            className="w-13 bg-linear-to-r font-rubik from-blue-700 to-fuchsia-400 rounded-xl"
            src={assets?.download_icon}
            alt="Download Icon"
          />
          <div>
            <p className="text-xl font-medium">Download Image</p>
            <p className="text-sm text-black mt-1">
              Download your edited image with the transparent background ready
              for use in your projects or designs.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-16 text-center">
        <p className="text-lg text-white">
          Experience the simplicity and efficiency of our background removal
          tool today!
        </p>
      </div>
    </div>
  );
};

export default Steps;
