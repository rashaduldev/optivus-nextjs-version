import { FaArrowRight } from "react-icons/fa6";

const ArrowButton = ({padding}:any) => (
  <button
    className={`text-xl text-text-dark bg-light flex items-center justify-center rounded-full -rotate-45 cursor-pointer group ${padding}`} 
  >
    <FaArrowRight className="relative transition-all duration-800 group-hover:left-2" />
  </button>
);
export default ArrowButton;