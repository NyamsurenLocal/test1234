"use client";

import { useState } from "react";

export default function Home() {

  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);

  const price = 5999000;

  const minus = () => {
    if (month > 1) setMonth(month - 1);
  };

  const plus = () => {
    if (month < 15) setMonth(month + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-10">

      {/* top logos */}

      <div className="flex justify-between items-center mb-8">

        <div className="text-3xl font-bold">
          sono
        </div>

        <div className="text-right font-extrabold text-indigo-600 text-xl md:text-2xl">
          BUY NOW <br/> PAY LATER
        </div>

      </div>


      {/* card 1 */}

      <div className="bg-white rounded-3xl p-6 md:p-10 shadow mb-6">

        <h2 className="text-2xl font-bold mb-6">
          СОНГОДОГ
        </h2>

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

          {/* month control */}

          <div className="flex items-center gap-4">

            <button
              onClick={minus}
              className="w-10 h-10 border-2 border-black rounded-full text-xl"
            >
              -
            </button>

            <span className="text-2xl text-indigo-600 font-semibold">
              {month} сар
            </span>

            <button
              onClick={plus}
              className="w-10 h-10 border-2 border-black rounded-full text-xl"
            >
              +
            </button>

          </div>


          {/* price */}

          <div className="text-left md:text-right">

            <div className="text-gray-500">
              Сарын төлөлт
            </div>

            <div className="text-3xl font-bold text-indigo-600">
              {price.toLocaleString()} ₮
            </div>

          </div>

        </div>


        {/* slider */}

        <div className="mt-6">

          <input
            type="range"
            min="1"
            max="15"
            value={month}
            onChange={(e)=>setMonth(Number(e.target.value))}
            className="w-full"
          />

          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>1 сар</span>
            <span>15 сар</span>
          </div>

        </div>

      </div>



      {/* card 2 */}

      <div className="bg-white rounded-3xl p-6 md:p-10 shadow">

        <div className="flex flex-col md:flex-row md:justify-between gap-6">

          <div>

            <h2 className="text-2xl font-bold mb-4">
              ТЭГ ШИМТГЭЛ
            </h2>

            <div className="flex gap-3">

              {[1,2,3,4,5].map((i)=>(
                <button
                  key={i}
                  onClick={()=>setDay(i)}
                  className={`w-12 h-12 rounded-full border text-lg
                  ${day===i
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-gray-400"
                  }`}
                >
                  {i}
                </button>
              ))}

            </div>

          </div>



          <div className="text-left md:text-right">

            <div className="text-gray-500">
              Зээлийн нийт хугацаа
            </div>

            <div className="text-3xl font-bold text-indigo-600">
              15 хоног
            </div>

            <div className="text-gray-500 mt-2">
              15 хоногийн төлөлт
            </div>

            <div className="text-3xl font-bold text-indigo-600">
              {price.toLocaleString()} ₮
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}