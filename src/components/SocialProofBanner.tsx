import { motion } from "framer-motion";
import { socialProofData } from "@/data/homePageData";

export const SocialProofBanner = () => {
  return (
    <div className="bg-black/90 py-4 border-y border-white/10 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-8">
          {socialProofData.map((user, index) => (
            <motion.div 
              key={user.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              className="flex items-center gap-2 bg-white/5 p-2 rounded-xl backdrop-blur-md"
            >
              <img 
                src={user.avatar} 
                alt={`${user.name} avatar`} 
                className="w-10 h-10 rounded-full border-2 border-primary" 
              />
              <div className="text-white">
                <p className="text-sm">{user.name} {user.action}</p>
                <p className="text-xs text-white/60">{user.time}</p>
              </div>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white text-center bg-white/5 p-2 rounded-xl backdrop-blur-md"
          >
            <p className="text-sm">+50 pessoas acessando agora</p>
            <div className="flex -space-x-2 mt-1">
              {[3,4,5,6].map((num) => (
                <img 
                  key={num}
                  src={`https://i.pravatar.cc/32?img=${num}`} 
                  alt="" 
                  className="w-8 h-8 rounded-full border-2 border-black"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};