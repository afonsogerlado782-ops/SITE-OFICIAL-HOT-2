import { marqueeItems } from "@/data/homePageData";

export const MarqueeBanner = () => {
  return (
    <div className="relative overflow-hidden py-4 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600">
      <div className="flex justify-start items-center gap-4 animate-marquee whitespace-nowrap">
        {/* Double the items for seamless loop */}
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={index} className="text-white mx-4">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};