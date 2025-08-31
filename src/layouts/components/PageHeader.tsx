import { SectionHeaderProps } from "@/types";

const PageHeader = ({
  title,
  description,
  skewtext,
  skewBg,
  alignment,
  textColor,
}: SectionHeaderProps) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-duration="1000"
      className={
        alignment === "center"
          ? "text-center"
          : alignment === "right"
            ? "text-right"
            : "text-center lg:text-left"
      }
    >
      <div
        className={`inline-block relative px-3 py-0 skew-x-[-20deg] -skew-y-6 before:content-[''] before:absolute before:top-[43%] before:-right-[5px] before:w-[10px] before:h-[12px] before:bg-light before:rotate-[140deg] before:[clip-path:polygon(100%_0,0_100%,100%_100%)] ${skewBg ? skewBg : ""} ${alignment === "center" ? "flex justify-center px-8 text-text-light" : alignment === "right" ? "ml-auto" : " px-8 "}`}
      >
        <span className={`inline-block skew-x-[20deg] text-xs font-medium tracking-wide ${textColor ? textColor : "text-text-dark"}`}>
          {skewtext}{" "}
        </span>
      </div>
      <h1
        className={`text-6xl lg:text-[80px] font-semibold max-w-[790px] mx-auto lg:mx-0 tracking-[-1.5px] mb-4 leading-20 ${alignment === "center" ? "text-center max-w-full mx-auto" : alignment === "right" ? "ml-auto" : ""}`}
      >
        {title}
      </h1>
      <p
        className={`text-lg ${alignment === "center" ? "text-center max-w-[670px] mx-auto" : alignment === "left" ? "max-w-xl mx-0 md:mx-auto lg:mx-0" : "ml-auto text-right"}`}
      >
        {description}
      </p>
    </div>
  );
};

export default PageHeader;
