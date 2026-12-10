import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedCounter from "../components/AnimatedCounter";
import { RippleButton } from "@/components/ui/ripple-button";
import { API_BASE_URL } from "@/lib/apiBase";
import "./About.css";

const defaultAbout = {
  heading: "About Me",
  titleLine1: "A Passionate Developer Who",
  titleLine2: "Loves to Code",
  image: "/pic.png",
  imageAlt: "Dildar Hussain",
  description:
    "I’m Dildar Hussain, a Computer Science graduate from Khwaja Fareed University of Engineering and IT, where I studied from 2020 to 2024. I’m interested in frontend and software development, and I enjoy building responsive websites using JSON, CSS, JavaScript, React, and Bootstrap. I’m always learning and looking for opportunities to grow as a developer.",
  details: [
    { label: "Name", value: "Dildar Hussain" },
    { label: "Email", value: "webtect754@gmail.com" },
    { label: "Phone", value: "+92 326 650403 5" },
    { label: "Address", value: "Azaan City, Sahiwal" },
    { label: "Degree", value: "Bachelor's" },
    { label: "Freelance", value: "Available" },
  ],
  buttonText: "Download CV",
  cvLink: "/cv.pdf",
  stats: [
    { target: 50, suffix: "+", title: "Digital Products", compact: false },
    { target: 60, suffix: "+", title: "Direct Clients", compact: false },
    { target: 100, suffix: "+", title: "Total Projects", compact: true },
    { target: 80, suffix: "+", title: "Awards Win", compact: false },
  ],
};

function About() {
  const [ready, setReady] = useState(false);
  const [about, setAbout] = useState(defaultAbout);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/home-page`);

        if (!res.ok) {
          throw new Error("Could not load About page content");
        }

        const data = await res.json();
        const savedAbout = data.about ?? {};

        setAbout({
          ...defaultAbout,
          ...savedAbout,
          details: Array.isArray(savedAbout.details)
            ? savedAbout.details
            : defaultAbout.details,
          stats: Array.isArray(savedAbout.stats)
            ? savedAbout.stats
            : defaultAbout.stats,
        });
      } catch (error) {
        console.error("Error loading About page content:", error);
      }
    };

    fetchAbout();
  }, []);

  const detailColumns = [
    about.details.slice(0, 3),
    about.details.slice(3, 6),
  ];

  return (
    <>
      <section className="about-section">
        <motion.div
          className="container content-section text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          onAnimationComplete={() => setReady(true)}
          whileHover={ready ? { y: -12 } : undefined}
          whileTap={ready ? { y: -12 } : undefined}
        >
          <h4 className="about-heading">{about.heading}</h4>
          <h1 className="about-title">
            {about.titleLine1}
            <br className="d-none d-md-block" />
            {about.titleLine2}
          </h1>
        </motion.div>

        <div className="container my-5">
          <div className="row align-items-stretch gy-5 gy-lg-0">
            <div className="col-12 col-lg-5 d-flex">
              <div className="image-container w-100">
                <motion.img
                  src={about.image}
                  className="profile-image1"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8 }}
                  onAnimationComplete={() => setReady(true)}
                  whileHover={ready ? { y: -12 } : undefined}
                  whileTap={ready ? { y: -12 } : undefined}
                  alt={about.imageAlt}
                />
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <motion.div
                className="about-content mb-4"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                onAnimationComplete={() => setReady(true)}
                whileHover={ready ? { y: -12 } : undefined}
                whileTap={ready ? { y: -12 } : undefined}
              >
                <h2 className="about-heading">{about.heading}</h2>

                <p className="text-secondary about-text">
                  {about.description}
                </p>

                <div className="row gx-3 gy-3 mb-3">
                  {detailColumns.map((column, columnIndex) => (
                    <motion.div
                      className="col-12 col-md-6"
                      key={columnIndex}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8 }}
                    >
                      <ul className="item about-text">
                        {column.map((detail, detailIndex) => (
                          <li key={`${detail.label}-${detailIndex}`}>
                            <span>{detail.label}</span>
                            <p className="text-secondary">
                              {detail.label.toLowerCase() === "email" ? (
                                <Link
                                  className="text-decoration-none text-secondary"
                                  to="/contact"
                                >
                                  {detail.value}
                                </Link>
                              ) : (
                                detail.value
                              )}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                <div className="d-flex justify-content-center justify-content-lg-start">
                  <RippleButton
                    rippleColor="#00c0ff"
                    duration="1500ms"
                    onClick={() => {
                      setTimeout(() => {
                        window.open(about.cvLink, "_blank");
                      }, 750);
                    }}
                  >
                    {about.buttonText}
                  </RippleButton>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <div className="container cards">
        <div className="row gy-3 gx-2">
          {about.stats.map((stat, index) => (
            <motion.div
              className={`col-6 col-md-4 col-lg-3 ${
                index === 3 ? "mx-md-auto mx-lg-0" : ""
              }`}
              key={`${stat.title}-${index}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -14 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
            >
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                title={stat.title}
                compact={stat.compact}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

export default About;