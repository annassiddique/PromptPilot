import { Edit, Hash, Sparkles } from "lucide-react";
import React, { useState } from "react";

const BlogTitles = () => {
  const blogCategory = [
    "General",
    "Technology",
    "Business",
    "Health & Wellness",
    "Lifestyle",
    "Education",
    "Travel",
    "Food & Cooking",
  ];

  const [selectedCategory, setSelectedCategory] = useState(blogCategory[0]);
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
          <Sparkles className="w-6 text-[#F59E0B]" />
          
          <h1 className="text-xl font-semibold">AI Blog Title Generator</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Enter Your Topic</p>
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-2 px-3 mt-2 outline-none text-sm
        rounded-md border border-gray-300"
          placeholder="How artificial intelligence is transforming healthcare..."
          required
        />
        
        <p className="mt-4 text-sm font-medium">Select Blog Category</p>
        <div className="mt-3 flex gap-3 flex-wrap sm:max-w-9/11">
          {blogCategory.map((item, i) => (
            <span
              onClick={() => setSelectedCategory(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer
              ${
                selectedCategory === item
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "text-gray-500 border-gray-300 hover:bg-gray-50"
              }
                `}
              key={i}
            >
              {item}
            </span>
          ))}
        </div>
        <br />
        <button
          onClick={handleSubmit}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#F59E0B]
         to-[#EF4444] text-white px-4 py-4 mt-6 text-sm rounded-lg cursor-pointer
        hover:from-[#D97706] hover:to-[#DC2626] transition-all duration-200"
        >
          <Edit className="w-5" />
          Generate Blog Title
        </button>
      </div>
      
      <div
        className="w-full max-w-lg p-4 bg-white rounded-lg
      flex flex-col border border-gray-200 min-h-96 max-h-[600px]"
      >
        <div className="flex items-center gap-3">
          <Edit className="w-5 h-5 text-[#F59E0B]" />
          <h1 className="text-xl font-semibold">Your Generated Titles</h1>
        </div>
        
        <div className="flex-1 flex justify-center items-center">
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
            <Hash className="w-9 h-9" />
            <p className="text-center">
              Enter your topic and click "Generate Blog Title" to create catchy headlines
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogTitles;