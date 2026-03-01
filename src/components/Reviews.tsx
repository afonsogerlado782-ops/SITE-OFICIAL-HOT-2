
import { motion, AnimatePresence } from "framer-motion";
import { Star, ThumbsUp } from "lucide-react";

const reviews = [
  {
    name: "Rafael D.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=11",
    comment: "Entrei só pra ver como era… e fiquei horas. Surreal. Vale cada centavo.",
    date: "2 dias atrás"
  },
  {
    name: "Camila A.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    comment: "A qualidade é absurda. Não imaginava que seria nesse nível 🔥",
    date: "1 dia atrás"
  },
  {
    name: "Lucas V.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=3",
    comment: "Melhor investimento que fiz esse mês. Conteúdo atualizado direto!",
    date: "3 dias atrás"
  },
  {
    name: "André F.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=8",
    comment: "Muito bom mesmo. Quando começa a ver, não dá vontade de sair.",
    date: "5 dias atrás"
  },
  {
    name: "Marina C.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=9",
    comment: "Viciante demais. Já indiquei pra dois amigos.",
    date: "6 dias atrás"
  },
  {
    name: "Thiago L.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=15",
    comment: "VIP é outro nível. Quem entra entende.",
    date: "1 semana atrás"
  },
  {
    name: "Bruna S.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=1",
    comment: "Os bônus são diferenciados. Sempre tem novidade.",
    date: "2 semanas atrás"
  },
  {
    name: "Eduardo P.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=13",
    comment: "Já usei outras plataformas… essa aqui superou todas.",
    date: "3 dias atrás"
  },
  {
    name: "Carlos B.",
    rating: 4,
    avatar: "https://i.postimg.cc/vHsSgWH2/01c6a200229f3c2c87098f9dd99cbc14.jpg",
    comment: "Carlos recomenda! Ótimo custo-benefício, vale cada centavo.",
    date: "4 dias atrás"
  },
  {
    name: "Pedro H.",
    rating: 4,
    avatar: "https://i.postimg.cc/RFJZ2kkT/d373870d32ef046d0b5501d2d8aad7ab.jpg",
    comment: "Pedro acha muito bom, mas poderia ter mais conteúdo ao vivo.",
    date: "5 dias atrás"
  }
];

export const Reviews = () => {
  const averageRating = (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1);
  const fiveStarReviews = reviews.filter(review => review.rating === 5).length;
  const percentageFiveStars = ((fiveStarReviews / reviews.length) * 100).toFixed(0);

  return (
    <div className="space-y-8">
      <div className="bg-neutral-900 p-8 rounded-2xl shadow-lg border border-neutral-800 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-bold text-white">Avaliações dos Usuários</h3>
          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl font-bold text-primary">{averageRating}</span>
            <div className="flex gap-1">
              {Array(5).fill(null).map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${i < Math.round(Number(averageRating)) ? 'fill-primary text-primary' : 'text-neutral-700'}`}
                />
              ))}
            </div>
          </div>
          <p className="text-gray-300">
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
              className="bg-neutral-900 text-white p-6 rounded-xl shadow-lg border border-neutral-800 relative group"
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
                  <h4 className="font-semibold text-lg text-white">{review.name}</h4>
                  <div className="flex gap-1">
                    {Array(review.rating).fill(null).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                    {Array(5 - review.rating).fill(null).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-neutral-700" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 mb-4 italic">"{review.comment}"</p>
              <div className="text-right">
                <span className="text-sm text-gray-400">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
