import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaGoogle } from 'react-icons/fa';
import { SiJusteat } from 'react-icons/si'; // using as proxy for Justdial/Sulekha

export default function SocialMedia() {
  const socials = [
    { icon: <FaInstagram className="w-8 h-8" />, label: "Instagram", href: "https://www.instagram.com/alazeemmotorsworkshop/", color: "hover:text-[#E1306C]" },
    { icon: <FaFacebookF className="w-8 h-8" />, label: "Facebook", href: "https://www.facebook.com/profile.php?id=61576647720428", color: "hover:text-[#1877F2]" },
    { icon: <FaGoogle className="w-8 h-8" />, label: "Google Business", href: "https://share.google/JX1zKSvq7bs3tb2dM", color: "hover:text-[#DB4437]" },
    { icon: <span className="text-xl font-bold font-serif">jd</span>, label: "Justdial", href: "https://www.justdial.com/Bangalore/Al-Azeem-Motors-Work-Shop-Dooravani-Nagar/080PXX80-XX80-260219062724-S5Y4_BZDET", color: "hover:text-[#FF6B00]" },
    { icon: <span className="text-xl font-bold font-sans">Sulekha</span>, label: "Sulekha", href: "https://www.sulekha.com/service-provider/business/profile", color: "hover:text-[#0076D7]" }
  ];

  return (
    <section className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm tracking-widest text-muted-foreground uppercase mb-6">Find us on</p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-muted-foreground transition-all duration-300 transform hover:scale-110 ${social.color}`}
              title={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
