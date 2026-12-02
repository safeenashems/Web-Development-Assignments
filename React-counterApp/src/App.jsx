/*import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);

  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold mb-8">Counter</h1>
      <div className="text-6xl font-bold text-blue-600 mb-8">
        {count}
      </div>

      <div className="flex gap-6">

        <button
          onClick={decrease}
          className="w-16 h-16 rounded-full bg-red-500 text-white text-3xl hover:bg-red-600">
          -</button>

        <button
          onClick={reset}
          className="w-16 h-16 rounded-full bg-gray-500 text-white text-xl hover:bg-gray-600" >
          ↺</button>

        <button
          onClick={increase}
          className="w-16 h-16 rounded-full bg-green-500 text-white text-3xl hover:bg-green-600">
          +</button>
      </div>
    </div>
  );
}

export default App;*/
import { useState } from "react";

function App() {
 const [count, setCount] = useState(0);
 const increment= () => {
  setCount(count=>count + 1);
 }
const decrement = () => {
  setCount(count=>count - 1);
}
const reset=()=>{
  setCount(0);
}
return(
    <div className="h-screen flex justify-center items-center bg-gray-100">

      {/*my Signature */}
      <p  className="absolute bottom-3 right-3 text-sm text-gray-400">✨ SS</p>

      {/*tailwind wont allow explicit rem so adding square brackets to make it dynamic*/}
      <div className="h-[9rem] w-[12rem]   rounded-xl border-rose-500 border-[3px] font-bold ">
  
        <div className="h-1/2  flex justify-center items-center">
        <h1 className=" text-5xl">{count}</h1>
        </div>

        <div className="h-1/2 flex bg-rose-500 text-white justify-evenly items-center ">

        {/*white/50 for softer white border tahn white content.*/}
            <button onClick={increment} className="h-[2rem] w-[2rem]  text-4xl w-full h-full border-r-2 border-white/50"> + </button>
            
            {/*bottom-1 is given b'coz - minus look little below compared to rest of them.*/}
            <button onClick={decrement} className="h-[2rem] w-[2rem] text-5xl w-full h-full  relative bottom-1"> - </button>
            <button onClick={reset} className="h-[2rem] w-[2rem] text-3xl w-full h-full border-l-2 border-white/50"> ↺ </button>
        </div>
      </div>
    </div>
);
}
export default App;