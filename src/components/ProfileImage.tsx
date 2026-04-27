import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const ProfileImage = () => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      style={{ rotateX, rotateY, perspective: 800 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-48 h-48 md:w-64 md:h-64 mx-auto md:mx-0 shrink-0"
    >
      <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-border hover:shadow-[0_0_40px_-8px_hsl(var(--foreground)/0.15)] transition-shadow duration-500">
        <img
          src="/profile.jpg"
          alt="Divagar J M"
          loading="lazy"
          className="w-full h-full object-cover dark:grayscale dark:hover:grayscale-0 transition-all duration-500"
        />
      </div>
    </motion.div>
  );
};

export default ProfileImage;
