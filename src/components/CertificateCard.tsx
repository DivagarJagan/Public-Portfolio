import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface CertificateCardProps {
  title: string;
  issuer: string;
  href: string;
  index: number;
}

const CertificateCard = ({ title, issuer, href, index }: CertificateCardProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="glass-card rounded-xl p-5 flex items-center justify-between gap-4 group cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_-8px_hsl(var(--foreground)/0.12)]"
    >
      <div>
        <h4 className="font-heading font-semibold text-sm text-foreground">{title}</h4>
        <p className="text-xs text-muted-foreground font-body mt-0.5">{issuer}</p>
      </div>
      <div className="shrink-0 w-8 h-8 rounded-lg glass-card flex items-center justify-center text-muted-foreground group-hover:text-foreground transition-colors">
        <ExternalLink size={14} />
      </div>
    </motion.a>
  );
};

export default CertificateCard;
