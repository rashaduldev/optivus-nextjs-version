import ArrowButton from "@/components/ArrowButton";
import Image from "next/image";

interface ServiceCardProps {
  service: {
    title: string;
    description: string;
    tags: string[];
    image: string;
  };
}
const ServiceCard = ({ service }: ServiceCardProps) => {    
  const { title, description, tags, image } = service; 
  return (
    <article className="card group relative rounded-3xl w-full max-w-157 h-137.5 overflow-visible">
      <figure className="w-full h-full relative rounded-3xl">
        <Image src={image} alt={title} className="w-full h-full object-cover rounded-3xl" fill />
        <div
          className="absolute left-0 right-0 bottom-0 h-55 pointer-events-none z-10 rounded-3xl"
          style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0) 100%)" }}
        />
        <figcaption className="p-6 absolute top-0 flex flex-col justify-between h-full w-full z-20 overflow-visible">
          <div className="flex justify-between items-center w-full">
            <div className="flex flex-row items-center gap-2">
              {tags.map((tag, idx) => (
                <span key={idx} className="py-1 px-4 bg-text-light text-text-dark rounded-full">
                  {tag}
                </span>
              ))}
            </div>
             <ArrowButton />
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-semibold">{title}</h4>
            <p className="sm opacity-90">{description}</p>
          </div>
        </figcaption>
      </figure>
    </article>
  );
};

export default ServiceCard;
