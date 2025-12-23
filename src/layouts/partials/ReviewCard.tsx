import { ReviewItem } from "@/types";
import Image from "next/image";
import { FaStar } from "react-icons/fa6";

interface Props {
  data: ReviewItem;
}

const ReviewCard = ({ data }: Props) => {
  return (
    <div className="rounded-4xl px-10 py-15 border border-border bg-dark">
      <div className="flex flex-col gap-6">
        {/* Rating */}
        <div className="flex items-center space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar
              key={i}
              size={18}
              className={
                i < data.rating
                  ? "fill-quinary text-quinary"
                  : "text-default"
              }
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4">
          <h5 className="h5">“{data.title}”</h5>
          <span className="max-w-140 text-default">
            “{data.description}”
          </span>
        </div>

        {/* Author */}
        <div className="flex items-center gap-4">
          <Image
            src={data.avatar}
            alt={data.name}
            width={48}
            height={48}
            className="rounded-full border-[3px]"
          />
          <div className="flex flex-col">
            <span className="font-semibold">{data.name}</span>
            <span className="sm text-default">{data.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
