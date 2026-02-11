import React from "react";

export default function ProfileCard({ type, src, name, description }) {
  let color;
  let hover;
  let animation;
  if (type === "student") {
    color = "bg-green-900";
    hover = "hover:bg-green-700";
    animation="hover:animate-spin"


  } else if (type === "teacher") {
    color = "bg-blue-900";
    hover = "hover:bg-blue-700";
    animation="hover:animate-ping"

  } else if(type==="other") {
    color = "bg-indigo-700";
    hover = "hover:bg-indigo-500";
    animation="hover:animate-pulse"

  }else if(type==="friend") {
    color = "bg-purple-900";
    hover = "hover:bg-purple-700";
    animation="hover:animate-bounce"

  }
  return (
    <div className="profile p-20 flex flex-col  border-solid bg-amber-100 shadow-2xl rounded-4xl relative h-150 w-[90%] sm:w-[45%] ">
      <div className="absolute top-0 right-0 p-4">בס''ד</div>
      <img
        className={`w-50 h-50 rounded-full object-cover mx-auto  ${animation}`}
        src={src}
        alt="avatar"
      />
      <p className="name font-bold text-3xl text-center ">{name}</p>
      <p className="description text-2xl text-center text-gray-600">
        {description}
      </p>
      <div class="flex justify-end">
        <button
          className={`${color} ${hover} text-white font-bold py-2 px-4 transition duration-300 absolute inset-x-28 bottom-2 h-13 rounded-full hover:animate-bounce`}
        >
          Button
        </button>
      </div>
    </div>
  );
}
