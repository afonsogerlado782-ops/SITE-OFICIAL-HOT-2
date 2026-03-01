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
              {[
                "https://i.postimg.cc/CKqG6FDd/2cad4589fa88d5f51393515120d05984.jpg",
                "https://i.postimg.cc/fR6Xd6Ft/0c93fa48c3965a68ab99b67b5710676f.jpg",
                "https://i.postimg.cc/HLXM96Ds/dbf6d05623cf50b3261679a4ca946f80.jpg",
                "https://i.postimg.cc/PqYDQSsJ/3f9df7a02380e6fb96f7da35b04a32f5.jpg"
              ].map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-black object-cover"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};