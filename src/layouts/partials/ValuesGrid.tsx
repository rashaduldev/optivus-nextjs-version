import { ValueCard } from "@/types";
import Image from "next/image";

type Props = { cards: ValueCard[] };

export default function ValuesGrid({ cards }: Props) {
  return (
    <div data-aos="fade-up" data-aos-duration="1000" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div key={card.title} className="rounded-4xl flex flex-col gap-6 border border-border p-9 shadow-md bg-dark">
          <div>
            <Image height={500} width={400} className="min-w-[60px] min-h-[60px] max-w-[60px]" src={card.icon} alt={card.alt} />
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="h6 leading-7">{card.title}</h5>
            <span className="md:max-w-sm md:mx-auto text-sm leading-6 text-balance">{card.description}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
