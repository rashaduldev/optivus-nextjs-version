import { ReviewData } from "@/types";
import ReviewCard from "./ReviewCard";

interface Props {
  data: ReviewData;
}

const ReviewSection = ({ data }: Props) => {  
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transform">
      {data.items.map((item, index) => (
        <ReviewCard key={index} data={item} />
      ))}
    </div>
  );
};

export default ReviewSection;
