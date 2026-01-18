import { Sparkles, Image } from "lucide-react";
import React, { useState } from "react";

const GenerateImages = () => {
  const ImageStyle = [
    "Realistic",
    "Studio Ghibli Style",
    "Anime Style",
    "Cartoon Style",
    "Fantasy Style",
    "Photorealistic Style",
    "3D Rendered Style",
    "Portrait Style",
  ];

  const [selectedStyle, setSelectedStyle] = useState(ImageStyle[0]);
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);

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
          <Sparkles className="w-6 text-[#8B5CF6]" />
          
          <h1 className="text-xl font-semibold">AI Image Generator</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Describe Your Vision</p>
        
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          className="w-full p-2 px-3 mt-2 outline-none text-sm
        rounded-md border border-gray-300"
          placeholder="A futuristic cityscape at sunset with flying cars..."
          required
        />
        
        <p className="mt-4 text-sm font-medium">Choose Art Style</p>
        <div className="mt-3 flex gap-3 flex-wrap sm:max-w-9/11">
          {ImageStyle.map((item, i) => (
            <span
              onClick={() => setSelectedStyle(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer
              ${
                selectedStyle === item
                  ? "bg-purple-50 text-purple-700 border-purple-200"
                  : "text-gray-500 border-gray-300 hover:bg-gray-50"
              }
                `}
              key={i}
            >
              {item}
            </span>
          ))}
        </div>
        <div className="my-6 flex items-center gap-2">
          <label className="relative cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={publish}
              onChange={(e) => setPublish(e.target.checked)}
            />
            <div className="w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-emerald-500 transition"></div>
            <span
              className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full
             transition peer-checked:translate-x-4"
            ></span>
            <p className="text-sm ml-12">Share this creation publicly</p>
          </label>
        </div>
        <button
          onClick={handleSubmit}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#8B5CF6]
         to-[#EC4899] text-white px-4 py-4 mt-6 text-sm rounded-lg cursor-pointer
        hover:from-[#7C3AED] hover:to-[#DB2777] transition-all duration-200"
        >
          <Image className="w-5" />
          Generate My Image
        </button>
      </div>
      
      <div
        className="w-full max-w-lg p-4 bg-white rounded-lg
      flex flex-col border border-gray-200 min-h-96 max-h-[600px]"
      >
        <div className="flex items-center gap-3">
          <Image className="w-5 h-5 text-[#8B5CF6]" />
          <h1 className="text-xl font-semibold">Your Generated Image</h1>
        </div>
        
        <div className="flex-1 flex justify-center items-center">
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
            <Image className="w-9 h-9" />
            <p className="text-center">
              Describe your vision and click "Generate My Image" to create stunning AI artwork
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateImages;