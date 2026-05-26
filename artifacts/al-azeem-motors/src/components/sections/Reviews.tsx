import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
      rating: 5,
      text: "Absolutely the best service center in KR Puram. They diagnosed an engine issue that two other mechanics missed. My Royal Enfield feels brand new.",
    },
    {
      name: "Priya Menon",
      rating: 5,
      text: "Very professional and transparent. They explained exactly what needed to be fixed and didn't overcharge. Highly recommend their detailing service too!",
    },
    {
      name: "Mohammed Faiz",
      rating: 5,
      text: "Got performance tuning done for my KTM. The difference is night and day. The team here really knows their stuff. 10/10.",
    },
    {
      name: "Ankit Kumar",
      rating: 4,
      text: "Great experience overall. Fast turnaround on my general service and oil change. The workshop looks super premium and clean.",
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-card relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-[100%] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight"
          >
            Rider <span className="text-primary">Reviews</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Don't just take our word for it. Hear what the community has to say.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background border border-border p-8 rounded-xl relative group hover:border-primary/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted'}`} 
                  />
                ))}
              </div>
              
              <p className="text-foreground/90 text-lg mb-8 leading-relaxed italic">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
