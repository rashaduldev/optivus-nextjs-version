interface SectionHeaderProps {
  title: string;
  description?: string;
  skewtext?: string;
  skewBg?: string;
  alignment?: 'left' | 'center' | 'right';
  textColor?: string;
}

const SectionHeader = ({ title, description,skewtext,skewBg,alignment,textColor }: SectionHeaderProps) => (
  <div className={
      alignment === 'center'
        ? 'text-center'
        : alignment === 'right'
        ? 'text-right'
        : 'text-center lg:text-left'
    }>
    <div className={`inline-block relative px-3 py-0 ${textColor?textColor:"text-text-dark"} skew-x-[-20deg] -skew-y-6 before:content-[''] before:absolute before:top-[43%] before:-right-[5px] before:w-[10px] before:h-[12px] before:bg-light before:rotate-[140deg] before:[clip-path:polygon(100%_0,0_100%,100%_100%)] ${skewBg ? skewBg : ""} ${alignment === 'center' ? 'flex justify-center px-8 text-text-light' : alignment === 'right' ? 'ml-auto' : ' px-8 '}`}>
    <span className="inline-block skew-x-[20deg] text-sm font-medium tracking-wide">{skewtext} </span>
    </div>
    <h1 className={`text-6xl font-semibold max-w-[790px] mx-auto lg:mx-0 tracking-[-1.5px] my-4 ${alignment === 'center' ? 'text-center max-w-full mx-auto' : alignment === 'right' ? 'ml-auto' : ''}`}>{title}</h1>
   <p className={`text-lg leading-8 ${alignment === 'center' ? 'text-center max-w-[590px] mx-auto' : alignment === 'left' ? 'max-w-xl mx-left md:mx-auto lg:mx-0' : 'ml-auto text-right'}`}>
  {description}
</p>
  </div>
);
export default SectionHeader;
