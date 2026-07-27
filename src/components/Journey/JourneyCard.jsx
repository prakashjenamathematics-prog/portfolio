import { motion } from "framer-motion";

export default function JourneyCard({
  title,
  subtitle,
  description,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group w-full max-w-[320px]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl">

        {/* Top Gradient */}
        <div className={`h-2 bg-gradient-to-r ${color}`}></div>

        {/* Hover Glow */}
        <div
          className={`absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-r ${color} opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20`}
        ></div>

        <div className="relative p-6">

          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${color} text-3xl text-white shadow-lg`}
          >
            <Icon />
          </motion.div>

          {/* Title */}
          <h3 className="mt-5 text-center text-xl font-bold text-slate-900">
            {title}
          </h3>

          {/* Subtitle */}
          <p className="mt-1 text-center text-sm font-medium text-blue-600">
            {subtitle}
          </p>

          {/* Divider */}
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-blue-500"></div>

          {/* Description */}
          <p className="mt-4 text-center text-sm leading-7 text-slate-600">
            {description}
          </p>

        </div>
      </div>
    </motion.div>
  );
}