
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 py-4">
      {["Todos", ...categories].map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          className={`rounded-full text-sm ${
            selectedCategory === category 
              ? "bg-primary text-white"
              : "bg-black/20 backdrop-blur-sm border-white/10 text-white hover:bg-white/10"
          }`}
          onClick={() => onSelectCategory(category)}
        >
          {selectedCategory === category && (
            <motion.div
              layoutId="activePill"
              className="absolute inset-0 bg-primary rounded-full -z-10"
              initial={false}
              transition={{ type: "spring", duration: 0.5 }}
            />
          )}
          {category}
        </Button>
      ))}
    </div>
  );
};
