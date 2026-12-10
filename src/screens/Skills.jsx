import { useEffect, useState } from "react";
import SkillBar from "../components/Skillbar";
import { motion } from "framer-motion";
import { API_BASE_URL } from "@/lib/apiBase";
import "./Skills.css";

const defaultSkills = {
  heading: "Skills",
  titleLine1: "I Work Hard to Improve My Skills",
  titleLine2: "Regularly",
  items: [
    { name: "HTML", percentage: 100 },
    { name: "CSS", percentage: 95 },
    { name: "Bootstrap", percentage: 85 },
    { name: "JavaScript", percentage: 90 },
    { name: "JSON", percentage: 85 },
    { name: "React", percentage: 90 },
  ],
};

function Skills() {
  const [skills, setSkills] = useState(defaultSkills);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/home-page`);

        if (!res.ok) {
          throw new Error("Could not load skills");
        }

        const data = await res.json();
        const savedSkills = data.skills ?? {};

        setSkills({
          ...defaultSkills,
          ...savedSkills,
          items: Array.isArray(savedSkills.items)
            ? savedSkills.items
            : defaultSkills.items,
        });
      } catch (error) {
        console.error("Error loading skills:", error);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section className="skills-section pt-4 pt-md-5">
      <motion.div
        className="container text-center mt-4 mt-md-5 mb-4 mb-md-5 px-3"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        whileHover={{ y: -12 }}
        whileTap={{ y: -12 }}
      >
        <h4 style={{ color: "#00c0ff" }}>{skills.heading}</h4>

        <h1 className="fs-1 lh-sm">
          {skills.titleLine1}
          <br className="d-none d-md-block" />
          {skills.titleLine2}
        </h1>
      </motion.div>

      <div className="container">
        {skills.items.length === 0 ? (
          <p className="skills-empty">Skills will appear here soon.</p>
        ) : (
          <div className="skills-grid">
            {skills.items.map((skill, index) => (
              <motion.div
                key={`${skill.name}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: "easeOut",
                }}
              >
                <SkillBar name={skill.name} percentage={skill.percentage} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;