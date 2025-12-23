import { FaArrowRight } from "react-icons/fa6";

const ArrowButton = ({ padding }: any) => (
  <button
    data-aos="fade-up"
    data-aos-duration="1000"
    className={`relative w-12 h-12 overflow-hidden text-xl text-text-dark bg-light flex items-center justify-center rounded-full cursor-pointer group ${padding}`}
  >
    <FaArrowRight
      className="absolute text-2xl -rotate-45 transition-all duration-500 ease-in-out group-hover:-translate-y-6 group-hover:translate-x-6 group-hover:opacity-0"
    />
    <FaArrowRight
      className="absolute text-2xl -rotate-45 translate-y-6 -translate-x-6 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:translate-x-0 group-hover:opacity-100"
    />
  </button>
);

export default ArrowButton;