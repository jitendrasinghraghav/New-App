import React from "react";

const Category = () => {
  const arr = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];
  return (
    <div className="flex justify-center gap-5 mt-5">
      {arr.map((item, index) => (
        <button
          key={index}
          className="bg-indigo-600 py-3 px-5 rounded-2xl text-white text-2xl hover:bg-indigo-800"
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Category;
// business entertainment general health science sports technology;
