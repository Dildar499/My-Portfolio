import { motion } from "framer-motion";

function StatCard({ icon, label, value, hint, index = 0 }) {
  return (
    <motion.div
      className="dash-stat"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -12 }}
    >
      <div className="dash-stat__icon">{icon}</div>
      <div className="dash-stat__value">{value}</div>
      <div className="dash-stat__label">{label}</div>
      {hint && <div className="dash-stat__hint">{hint}</div>}
    </motion.div>
  );
}

export default StatCard;
