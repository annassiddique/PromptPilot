/* eslint-disable no-unused-vars */
import { Eraser, Sparkles } from "lucide-react";
import React, { useState } from "react";

const RemoveBackground = () => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="-full overflow-y-scroll p-6 flex items-start
    flex-wrap gap-4 text-slate-700"
    >
      <div
        className="w-full max-w-lg bg-white
      p-4 rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#10B981]" />

          <h1 className="text-xl font-semibold">AI Background Remover</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Choose Your Image</p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setInput(e.target.files[0])}
          className="w-full p-2 px-3 mt-2 outline-none text-sm
        rounded-md border border-gray-300 text-gray-600"
          required
        />
        <p className="text-xs text-gray-500 font-light mt-1 ">
          Supports JPG, PNG, WEBP and other image formats
        </p>

        <button
          onClick={handleSubmit}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#10B981] 
        to-[#059669] text-white px-4 py-4 mt-6 text-sm rounded-lg cursor-pointer
        hover:from-[#059669] hover:to-[#047857] transition-all duration-200"
        >
          <Eraser className="w-5" />
          Remove Background
        </button>
      </div>

      <div
        className="w-full max-w-lg p-4 bg-white rounded-lg
      flex flex-col border border-gray-200 min-h-96 max-h-[600px]"
      >
        <div className="flex items-center gap-3">
          <Eraser className="w-5 h-5 text-[#10B981]" />
          <h1 className="text-xl font-semibold">Your Processed Image</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
            <Eraser className="w-9 h-9" />
            <p className="text-center">
              Upload your image and click "Remove Background" to get a clean,
              transparent result
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RemoveBackground;
