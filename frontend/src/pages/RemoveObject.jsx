/* eslint-disable no-unused-vars */
import { Scissors, Sparkles } from "lucide-react";
import React, { useState } from "react";

const RemoveObject = () => {
  const [input, setInput] = useState("");
  const [object, setObject] = useState("");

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
          <Sparkles className="w-6 text-[#EF4444]" />

          <h1 className="text-xl font-semibold">AI Object Remover</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Upload Your Image</p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setInput(e.target.files[0])}
          className="w-full p-2 px-3 mt-2 outline-none text-sm
        rounded-md border border-gray-300 text-gray-600"
          required
        />

        <p className="mt-4 text-sm font-medium">Describe What to Remove</p>
        <textarea
          value={object}
          onChange={(e) => setObject(e.target.value)}
          rows={4}
          className="w-full p-2 px-3 mt-2 outline-none text-sm
        rounded-md border border-gray-300"
          placeholder="Person in red shirt, car in the background, watermark..."
          required
        />

        <button
          onClick={handleSubmit}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#EF4444] 
        to-[#DC2626] text-white px-4 py-4 mt-6 text-sm rounded-lg cursor-pointer
        hover:from-[#DC2626] hover:to-[#B91C1C] transition-all duration-200"
        >
          <Scissors className="w-5" />
          Remove Object
        </button>
      </div>

      <div
        className="w-full max-w-lg p-4 bg-white rounded-lg
      flex flex-col border border-gray-200 min-h-96 max-h-[600px]"
      >
        <div className="flex items-center gap-3">
          <Scissors className="w-5 h-5 text-[#EF4444]" />
          <h1 className="text-xl font-semibold">Your Edited Image</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
            <Scissors className="w-9 h-9" />
            <p className="text-center">
              Upload an image, describe what to remove, and click "Remove
              Object" to clean up your photo
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RemoveObject;
