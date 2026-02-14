import { motion } from 'framer-motion';

export const SkeletonCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 rounded-2xl bg-gray-50 animate-pulse"
    >
      <div className="w-12 h-12 rounded-full bg-gray-200 mb-4" />
      <div className="h-6 bg-gray-200 rounded mb-2 w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-full" />
      <div className="h-4 bg-gray-200 rounded w-2/3 mt-2" />
    </motion.div>
  );
};

export const SkeletonImage = () => {
  return (
    <div className="w-full h-64 bg-gray-200 rounded-lg animate-pulse flex items-center justify-center">
      <div className="w-16 h-16 bg-gray-300 rounded-full animate-pulse" />
    </div>
  );
};