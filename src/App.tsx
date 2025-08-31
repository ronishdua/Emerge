import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className='flex justify-center gap-10 mb-8'>
        <a href='https://vite.dev' target='_blank'>
          <img
            src={viteLogo}
            className='h-24 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa] hover:animate-pulse'
            alt='Vite logo'
          />
        </a>
        <a href='https://react.dev' target='_blank'>
          <img
            src={reactLogo}
            className='h-24 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#61dafbaa] hover:animate-spin animate-spin'
            alt='React logo'
            style={{ animationDuration: "20s" }}
          />
        </a>
      </div>
      <h1 className='text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-8'>
        Vite + React
      </h1>
      <div className='bg-gray-800 p-8 rounded-lg shadow-lg'>
        <button
          onClick={() => setCount((count) => count + 1)}
          className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors duration-200'
        >
          count is {count}
        </button>
        <p className='mt-4 text-gray-300'>
          Edit{" "}
          <code className='bg-gray-700 px-2 py-1 rounded'>src/App.tsx</code> and
          save to test HMR
        </p>
      </div>
      <p className='read-the-docs text-gray-400 mt-8'>
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
