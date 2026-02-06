interface ButtonProps {
  text: string;
  onClick: () => void;
}
export default function Button({ text, onClick }: ButtonProps) {
  return (
    // <div className="relative">
    //   <div className="absolute -inset-5">
    //     <div className="w-full h-full max-w-sm mx-auto lg:mx-0 opacity-30 blur-lg bg-linear-to-r from-yellow-400 via-pink-500 to-green-600"></div>
    //   </div>
    //   <a
    //     href="#"
    //     onClick={onClick}
    //     title=""
    //     className="relative z-10 inline-flex items-center justify-center w-full px-8 py-3 text-lg font-bold text-white transition-all duration-200 bg-gray-800 border-2 border-transparent sm:w-auto rounded-xl font-pj hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 hover:cursor-pointer"
    //     role="button"
    //   >
    //     {text}
    //   </a>
    // </div>

    <div className="container max-w-full">
      {/* <div className="h-screen bg-black flex flex-wrap content-center justify-evenly"> */}
      <div className="relative inline-flex group">
        <div className="absolute transitiona-all duration-1000 opacity-70 -inset-px bg-linear-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
        <a
          href="#"
          title="button"
          onClick={onClick}
          className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-indigo-900 font-pj focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          role="button"
        >
          {text}
        </a>
      </div>
    </div>
    // </div>
  );
}
