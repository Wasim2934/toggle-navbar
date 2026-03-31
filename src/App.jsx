import { AiOutlineMenu } from "react-icons/ai";
import { useState } from "react";

function App() {

  const [mobileView, setMobileView] = useState(false);

  return (
    <div className="flex justify-between items-center p-4 bg-[lightseagreen]">
      <h1 className="font-bold text-2xl">BrandLogo</h1>

      <div className="flex gap-4 text-[18px] max-[670px]:hidden">
        <a href="" className="hover:bg-[lightgray] transition-all duration-400 rounded px-1.5">Home</a>
        <a href="" className="hover:bg-[lightgray] transition-all duration-400 rounded px-1.5">About</a>
        <a href="" className="hover:bg-[lightgray] transition-all duration-400 rounded px-1.5">Contact</a>
        <a href="" className="hover:bg-[lightgray] transition-all duration-400 rounded px-1.5">service</a>
        <a href="" className="hover:bg-[lightgray] transition-all duration-400 rounded px-1.5">Profile</a>
        <a href="" className="hover:bg-[lightgray] transition-all duration-400 rounded px-1.5">Settings</a>
      </div>

      <div className="flex justify-center items-center gap-2.5 text-2xl">
        <button>🛒</button>
        <button>🛒</button>
        <AiOutlineMenu className="min-[670px]:hidden" onClick={() => { setMobileView(!mobileView) }} />
      </div>

      {/* Mobile Menu */}
      <div className={`flex text-[18px] bg-black absolute top-0 left-0 h-screen flex-col w-60 p-5 items-center ${mobileView ? 'translate-x-0' : '-translate-x-full'} transition-all duration-400 min-[670px]:-translate-x-full`}>

        <button className="absolute top-0 right-0 p-2" onClick={() => { setMobileView(false) }}>❌</button>

        <a className="hover:bg-[#323232] w-full text-center transition-all duration-400 mt-3 py-5 px-1.5 rounded">Home</a>
        <a className="hover:bg-[#323232] w-full text-center transition-all duration-400 py-5 px-1.5 rounded">About</a>
        <a className="hover:bg-[#323232] w-full text-center transition-all duration-400 py-5 px-1.5 rounded">Contact</a>
        <a className="hover:bg-[#323232] w-full text-center transition-all duration-400 py-5 px-1.5 rounded">service</a>
        <a className="hover:bg-[#323232] w-full text-center transition-all duration-400 py-5 px-1.5 rounded">Profile</a>
        <a className="hover:bg-[#323232] w-full text-center transition-all duration-400 py-5 px-1.5 rounded">Settings</a>

      </div>

    </div>
  )
}

export default App
