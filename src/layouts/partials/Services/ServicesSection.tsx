import ServiceCard from "./ServiceCard";
import { getMDData } from "@/helpers/md";

export interface ServiceItem {
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export interface ServicesData {
  items: ServiceItem[];
}

export const getServices = async (): Promise<ServiceItem[]> => {
  const raw = getMDData<ServicesData>("sections/services.md");
  return raw.items || [];
};

interface Props {
  services: ServiceItem[];
}

const ServicesSection = ({ services }: Props) => {    
  return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} service={service} />
          ))}
        </div>
  );
};

export default ServicesSection;
