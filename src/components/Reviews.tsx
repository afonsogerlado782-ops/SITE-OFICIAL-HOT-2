
import { motion, AnimatePresence } from "framer-motion";
import { Star, ThumbsUp } from "lucide-react";

const reviews = [
  {
    name: "Ana S.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=1",
    comment: "Melhor conteúdo que já vi! Qualidade incrível. Ana está amando o Match Flix!",
    date: "2 dias atrás"
  },
  {
    name: "Ricardo M.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=8",
    comment: "Vale muito a pena! Ricardo aprova esse conteúdo exclusivo e de primeira.",
    date: "1 semana atrás"
  },
  {
    name: "Julia P.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=3",
    comment: "Julia não se arrepende! Melhor decisão que fiz nos últimos tempos.",
    date: "3 dias atrás"
  },
  {
    name: "Pedro H.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=4",
    comment: "Pedro acha muito bom, mas poderia ter mais conteúdo ao vivo.",
    date: "5 dias atrás"
  },
  {
    name: "Mariana R.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    comment: "Impressionante! Mariana está adorando as lives incríveis.",
    date: "1 dia atrás"
  },
  {
    name: "Carlos B.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=6",
    comment: "Carlos recomenda! Ótimo custo-benefício, vale cada centavo.",
    date: "4 dias atrás"
  },
  {
    name: "Beatriz L.",
    rating: 3,
    avatar: "https://i.pravatar.cc/150?img=9",
    comment: "Beatriz diz que o conteúdo é bom, mas o app às vezes trava.",
    date: "2 semanas atrás"
  },
  {
    name: "Fernando S.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=12",
    comment: "Fernando está impressionado! Superou minhas expectativas com conteúdo profissional.",
    date: "6 dias atrás"
  },
  {
    name: "Luísa M.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=10",
    comment: "Luísa adora as notificações de novo conteúdo. Sempre atualizado!",
    date: "3 dias atrás"
  },
  {
    name: "Diego R.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=11",
    comment: "Diego aprova: Interface incrível e conteúdo de qualidade de primeira!",
    date: "1 semana atrás"
  },
  {
    name: "Paulo N.",
    rating: 3,
    avatar: "https://i.pravatar.cc/150?img=13",
    comment: "Paulo acha bom, mas poderia ter mais variedade de conteúdo.",
    date: "2 semanas atrás"
  },
  {
    name: "Gabriel T.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=14",
    comment: "Gabriel garante: Melhor plataforma que já usei! Vale cada centavo.",
    date: "4 dias atrás"
  }
];

export const Reviews = () => {
  const averageRating = (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1);
  const fiveStarReviews = reviews.filter(review => review.rating === 5).length;
  const percentageFiveStars = ((fiveStarReviews / reviews.length) * 100).toFixed(0);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-bold text-gray-800">Avaliações dos Usuários</h3>
          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl font-bold text-primary">{averageRating}</span>
            <div className="flex gap-1">
              {Array(5).fill(null).map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-6 h-6 ${i < Math.round(Number(averageRating)) ? 'fill-primary text-primary' : 'text-gray-300'}`}
                />
              ))}
            </div>
          </div>
          <p className="text-gray-600">
            Baseado em {reviews.length} avaliações • {percentageFiveStars}% dos usuários deram 5 estrelas
          </p>
          <div className="flex items-center justify-center gap-2 text-primary">
            <ThumbsUp className="w-5 h-5" />
            <span className="font-medium">Recomendado pela maioria dos usuários</span>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatePresence>
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-lg border border-gray-100 relative group"
            >
              <div className="absolute -top-2 -right-2 bg-primary text-white text-sm px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                {review.rating}/5
              </div>
              <div className="flex items-center gap-4 mb-4">
                <motion.img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <div>
                  <h4 className="font-semibold text-lg">{review.name}</h4>
                  <div className="flex gap-1">
                    {Array(review.rating).fill(null).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                    {Array(5 - review.rating).fill(null).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gray-300" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
              <div className="text-right">
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
