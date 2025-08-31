import { SectionHeaderProps } from "@/types";

const SectionHeader = ({ title, description,skewtext,skewBg,alignment,textColor, rotateY }: SectionHeaderProps) => (
  <div 
  data-aos="fade-up"
  data-aos-duration="1000"
  className={
      alignment === 'center'
        ? 'text-center'
        : alignment === 'left'
        ? 'text-center xl:text-left'
        : 'text-center xl:text-left'
    }>
    <div className={`inline-block relative px-3 ${textColor?textColor:"text-text-dark"} skew-x-[-20deg] ${rotateY?rotateY:"-skew-y-6"} before:content-[''] before:absolute before:top-[43%] before:-right-[5px] before:w-[10px] before:h-[12px] before:bg-light before:rotate-[140deg] before:[clip-path:polygon(100%_0,0_100%,100%_100%)] ${skewBg ? skewBg : ""} ${alignment === 'center' ? 'flex justify-center px-8 text-text-light' : alignment === 'left' ? 'mx-auto xl:mx-0' : 'mx-auto px-8 '}`}>
      <span className="inline-block text-xs leading-5 font-medium">
        {skewtext}
      </span>
    </div>
    <h1 className={`text-4xl lg:text-[60px] leading-12 lg:leading-16 font-medium max-w-[800px] mx-auto xl:mx-0 lg:tracking-[-1.5px] my-4 ${alignment === 'center' ? 'text-center max-w-full mx-auto' : alignment === 'left' ? 'mx-auto xl:mx-0' : ''}`}>{title}</h1>
   <p className={`leading-7 ${alignment === 'center' ? 'text-center max-w-[590px] mx-auto' : alignment === 'left' ? 'max-w-xl mx-0 md:mx-auto xl:mx-0' : 'ml-auto text-right'}`}>
  {description}
</p>
  </div>
);
export default SectionHeader;
