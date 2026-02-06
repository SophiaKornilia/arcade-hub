interface SmallButtonProps {
  text: string;
  onClick: () => void;
}

export default function SmallButton({ text, onClick }: SmallButtonProps) {
  return (
    <div className="container max-w-full ">
      <div className="relative inline-flex group ">
        <div className="absolute transitiona-all duration-1000 opacity-70 -inset-px bg-linear-to-r from-[#390227] via-[#730768] to-[#79206f] blur-sm group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt rounded-xl"></div>
        <a
          href="#"
          title="button"
          onClick={onClick}
          className="relative inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-white transition-all duration-200 bg-button font-pj focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          role="button"
        >
          {text}
        </a>
      </div>
    </div>
  );
}
