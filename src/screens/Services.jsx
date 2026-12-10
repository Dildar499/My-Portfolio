import { useEffect, useState } from "react";
import "./Services.css";
import { motion } from "motion/react";
import { API_BASE_URL } from "@/lib/apiBase";

// Animation for individual elements
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Animation for multiple children
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

function Services() {
  const [ready, setReady] = useState(false);
  const [servicesPage, setServicesPage] = useState(null);

  useEffect(() => {
    const fetchServicesPage = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/home-page`);

        if (!res.ok) {
          throw new Error("Could not load Services page content");
        }

        const data = await res.json();
        setServicesPage(data.servicesPage ?? null);
      } catch (error) {
        console.error("Error loading Services page:", error);
      }
    };

    fetchServicesPage();
  }, []);
  return (
    <>
      {/* Services Heading */}
      <motion.div
        className="container text-center px-3"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        onAnimationComplete={() => setReady(true)}
        whileHover={ready ? { y: -12 } : undefined}
        whileTap={ready ? { y: -12 } : undefined}
        transition={{ duration: 0.5 }}
      >
        <h4 style={{ color: "#00c0ff" }}>
          {servicesPage?.heading ?? "Services"}
        </h4>

        <h1 className="section-title">
          {servicesPage?.title ?? "What I Do for My Clients"}
        </h1>
      </motion.div>

      {/* Services Cards */}
      <motion.div
        className="container card-products"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div className="row gy-4" variants={staggerContainer}>
          <div className="col-lg-4 col-md-6 col-12">
            <motion.div
              className="card1"
              variants={fadeUp}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -12 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
              transition={{ duration: 0.5 }}
            >
              <div>
                <svg
                  fill="currentColor"
                  style={{ color: "#10c4ff" }}
                  xmlns="http://www.w3.org/2000/svg"
                  height="50px"
                  viewBox="0 -1 433.6 433"
                  width="100px"
                  className="svg replaced-svg"
                >
                  <path
                    d="m90 50.300781h333.699219c.007812-22.09375-17.90625-40.007812-40-40h-333.699219c-22.09375-.007812-40.007812 17.90625-40 40v244.199219c-.007812 22.09375 17.90625 40.007812 40 40v-244.199219c-.007812-22.09375 17.90625-40.007812 40-40zm0 0"
                    fill="transparent"
                  ></path>
                  <path d="m6.800781 249.199219h420v20h-420zm0 0"></path>
                  <path d="m383.601562.300781h-333.601562c-27.609375.007813-49.9882812 22.390625-50 50v244.199219c.0117188 27.609375 22.390625 49.988281 50 50h156.800781v65.800781h-72.601562c-5.523438 0-10 4.476563-10 10 0 5.523438 4.476562 10 10 10h170c5.523437 0 10-4.476562 10-10 0-5.523437-4.476563-10-10-10h-77.398438v-65.800781h156.800781c27.609376-.011719 49.988282-22.390625 50-50v-244.199219c-.011718-27.609375-22.390624-49.992187-50-50zm30 294.199219c-.050781 16.546875-13.453124 29.953125-30 30h-333.601562c-16.546875-.046875-29.953125-13.453125-30-30v-244.199219c.046875-16.550781 13.453125-29.953125 30-30h333.699219c16.550781.046875 29.953125 13.449219 30 30v244.199219zm0 0"></path>
                </svg>
              </div>
              <h2>{servicesPage?.cards?.[0]?.title ?? "web Design"}</h2>
              <p>
                {servicesPage?.cards?.[0]?.description ??
                  "I design clean, responsive websites that help businesses present themselves professionally online. I focus on clear layouts, easy navigation, and designs that work smoothly on phones, tablets, and computers."}
              </p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div
              className="card1"
              variants={fadeUp}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -12 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
              transition={{ duration: 0.5 }}
            >
              <div>
                <svg
                  fill="currentColor"
                  style={{ color: "#10c4ff" }}
                  xmlns="http://www.w3.org/2000/svg"
                  height="50px"
                  viewBox="0 -59 400 400"
                  width="100px"
                  className="svg replaced-svg"
                >
                  <path d="m329.5 30h-89.5v-20.199219c.101562-5.300781-4.199219-9.699219-9.5-9.800781-.101562 0-.199219 0-.300781 0h-61.199219c-5.398438-.0976562-9.898438 4.203125-10 9.703125v.097656 20.199219h-89.300781c-5.5 0-10 4.5-10 10s4.5 10 10 10h60.601562c-24.199219 21-39.300781 50.800781-39.300781 83.703125v67.296875h-18.199219c-5.402343 0-9.800781 4.402344-9.800781 9.800781v.199219 61.203125c-.101562 5.296875 4.199219 9.699219 9.5 9.796875h.300781 61.199219c5.398438.101562 9.898438-4.296875 10-9.699219v-.097656-61.203125c0-5.5-4.5-10-10-10h-23v-67.296875c.101562-33.101563 18.601562-63.300781 48-78.5v15.796875c0 5.5 4.398438 10 9.898438 10h61.300781c5.402343 0 9.800781-4.398438 9.800781-9.796875 0-.101563 0-.101563 0-.203125v-15.796875c29.398438 15.097656 48 45.398437 48 78.5v67.296875h-22.800781c-5.597657 0-10.097657 4.402344-10.199219 10v61.203125c.101562 5.5 4.699219 9.898437 10.199219 9.796875h61.199219c5.203124.101562 9.5-4.097656 9.601562-9.398438 0-.101562 0-.300781 0-.398437v-61.203125c.199219-5.296875-4-9.796875-9.300781-10-.097657 0-.199219 0-.300781 0h-18.398438v-67.296875c0-33-14.800781-62.703125-39-83.703125h60.5c5.5 0 10-4.5 10-10s-4.5-10-10-10zm-205.5 232h-41v-41h41zm192 0h-41v-41h41zm-137-201v-41h41v16.601562 6.898438 17.5zm0 0"></path>
                  <g>
                    <path d="m39.101562 80.300781c-21.5 0-39.101562-17.898437-39.101562-39.898437s17.5-39.902344 39.101562-39.902344c21.597657 0 39.097657 17.902344 39.097657 39.902344s-17.597657 39.898437-39.097657 39.898437zm0-59.800781c-10.5 0-19.101562 8.902344-19.101562 19.902344s8.601562 19.898437 19.101562 19.898437 19.097657-8.898437 19.097657-19.898437-8.597657-19.902344-19.097657-19.902344zm0 0"></path>
                    <path d="m360.101562 79.5c-22 0-39.902343-17.5-39.902343-39.097656 0-21.601563 17.902343-39.101563 39.902343-39.101563s39.898438 17.5 39.898438 39.101563c0 21.597656-17.898438 39.097656-39.898438 39.097656zm0-58.199219c-11 0-19.902343 8.601563-19.902343 19.101563s8.902343 19.097656 19.902343 19.097656 19.898438-8.597656 19.898438-19.097656-8.898438-19.101563-19.898438-19.101563zm0 0"></path>
                  </g>
                </svg>
              </div>
              <h2>{servicesPage?.cards?.[1]?.title ?? "Graphic Design"}</h2>
              <p>
                {servicesPage?.cards?.[1]?.description ??
                  "I create clear, eye-catching graphics that help your brand communicate with clients. I focus on thoughtful layouts, consistent colors, and designs suited to your needs."}
              </p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div
              className="card1"
              variants={fadeUp}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -12 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
              transition={{ duration: 0.5 }}
            >
              <div>
                <svg
                  fill="currentColor"
                  style={{ color: "#10c4ff" }}
                  xmlns="http://www.w3.org/2000/svg"
                  height="50px"
                  viewBox="0 -37 400 400"
                  width="100px"
                  className="svg replaced-svg"
                >
                  <path
                    d="m66 10.417969h50.675781v259.398437h-50.675781zm0 0"
                    fill="transparent"
                  ></path>
                  <path
                    d="m236.4375 110.417969h46.066406v160.191406h-46.066406zm0 0"
                    fill="transparent"
                  ></path>
                  <path d="m326.675781 279.816406h-92.132812c-5.523438 0-10-4.480468-10-10v-158.539062c0-5.523438 4.476562-10 10-10h92.132812c5.523438 0 10 4.476562 10 10v158.539062c0 5.519532-4.476562 10-10 10zm-82.132812-20h72.132812v-138.539062h-72.132812zm0 0"></path>
                  <g>
                    <path d="m175 10c0-5.523438-4.476562-10-10-10h-101c-5.523438 0-10 4.476562-10 10v259c0 5.523438 4.476562 10 10 10h101c5.523438 0 10-4.476562 10-10zm-101 10h81v240h-81zm0 0"></path>
                    <path d="m390 306h-380c-5.523438 0-10 4.476562-10 10s4.476562 10 10 10h380c5.523438 0 10-4.476562 10-10s-4.476562-10-10-10zm0 0"></path>
                  </g>
                </svg>
              </div>
              <h2>{servicesPage?.cards?.[2]?.title ?? "Digital Marketing"}</h2>
              <p>
                {servicesPage?.cards?.[2]?.description ??
                  "I help businesses promote their products and services online with clear, engaging content and a consistent brand presence."}
              </p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div
              className="card1"
              variants={fadeUp}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -12 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
              transition={{ duration: 0.5 }}
            >
              <div>
                <svg
                  fill="currentColor"
                  style={{ color: "#10c4ff" }}
                  xmlns="http://www.w3.org/2000/svg"
                  height="50px"
                  viewBox="0 0 400 400"
                  width="100px"
                  className="svg replaced-svg"
                >
                  <g>
                    <path d="m200 124.476562c-5.523438 0-10-4.476562-10-10v-104.476562c0-5.523438 4.476562-10 10-10s10 4.476562 10 10v104.476562c0 5.523438-4.476562 10-10 10zm0 0"></path>
                    <path d="m200 400c-5.523438 0-10-4.476562-10-10v-104.476562c0-5.523438 4.476562-10 10-10s10 4.476562 10 10v104.476562c0 5.523438-4.476562 10-10 10zm0 0"></path>
                    <path d="m390 210h-104.476562c-5.523438 0-10-4.476562-10-10s4.476562-10 10-10h104.476562c5.523438 0 10 4.476562 10 10s-4.476562 10-10 10zm0 0"></path>
                    <path d="m114.476562 210h-104.476562c-5.523438 0-10-4.476562-10-10s4.476562-10 10-10h104.476562c5.523438 0 10 4.476562 10 10s-4.476562 10-10 10zm0 0"></path>
                  </g>
                  <path d="m200 337.871094c-76.023438 0-137.871094-61.847656-137.871094-137.871094s61.847656-137.871094 137.871094-137.871094 137.871094 61.847656 137.871094 137.871094-61.847656 137.871094-137.871094 137.871094zm0-255.742188c-65.097656 0-117.871094 52.773438-117.871094 117.871094s52.773438 117.871094 117.871094 117.871094 117.871094-52.773438 117.871094-117.871094-52.773438-117.871094-117.871094-117.871094zm0 0"></path>
                  <path d="m200 246.730469c-25.808594 0-46.730469-20.921875-46.730469-46.730469s20.921875-46.730469 46.730469-46.730469 46.730469 20.921875 46.730469 46.730469c-.027344 25.796875-20.933594 46.703125-46.730469 46.730469zm0-73.460938c-14.765625 0-26.730469 11.964844-26.730469 26.730469s11.964844 26.730469 26.730469 26.730469 26.730469-11.964844 26.730469-26.730469c-.015625-14.757812-11.972657-26.714844-26.730469-26.730469zm0 0"></path>
                </svg>
              </div>
              <h2>{servicesPage?.cards?.[3]?.title ?? "Photography"}</h2>
              <p>
                {servicesPage?.cards?.[3]?.description ??
                  "I capture polished photos that help people, products, and brands make a strong impression. I focus on thoughtful composition, lighting, and edits that fit the intended use."}
              </p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div
              className="card1"
              variants={fadeUp}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -12 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
              transition={{ duration: 0.5 }}
            >
              <div>
                <svg
                  style={{ color: "#10c4ff" }}
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  height="50px"
                  viewBox="0 0 454.30043 454"
                  width="100px"
                  className="svg replaced-svg"
                >
                  <path
                    d="m304.300781 369.648438c.003907-49.703126 40.296875-89.996094 90-90 6.386719.003906 12.753907.671874 19 2-28.410156-24.632813-69.136719-29.015626-102.136719-10.992188-33 18.027344-51.316406 54.664062-45.9375 91.882812 5.378907 37.214844 33.320313 67.167969 70.074219 75.109376-19.710937-17.089844-31.027343-41.90625-31-68zm0 0"
                    fill="transparent"
                  ></path>
                  <path
                    d="m123.601562 125.851562c0-52.855468 42.84375-95.703124 95.699219-95.703124 3.101563 0 6.101563.203124 9.101563.402343-32.089844-25.171875-76.597656-27.246093-110.890625-5.171875-34.289063 22.070313-50.832031 63.445313-41.207031 103.078125 9.625 39.628907 43.300781 68.808594 83.894531 72.691407-23.109375-18.148438-36.605469-45.910157-36.597657-75.296876zm0 0"
                    fill="transparent"
                  ></path>
                  <path
                    d="m219.199219 265.351562c11.292969-.011718 22.554687 1.160157 33.601562 3.5-25.121093-15.5-54.085937-23.640624-83.601562-23.5-88.097657.199219-159.398438 70.5-159.199219 166.199219l51-.101562c9.101562-85.300781 76.402344-145.898438 158.199219-146.097657zm0 0"
                    fill="transparent"
                  ></path>
                  <g>
                    <path d="m169.300781 211.550781c58.375 0 105.699219-47.324219 105.699219-105.699219 0-58.378906-47.324219-105.703124-105.699219-105.703124s-105.699219 47.324218-105.699219 105.703124c.054688 58.351563 47.34375 105.644532 105.699219 105.699219zm0-191.402343c47.332031 0 85.699219 38.371093 85.699219 85.703124 0 47.328126-38.367188 85.699219-85.699219 85.699219s-85.699219-38.371093-85.699219-85.699219c.054688-47.308593 38.390626-85.644531 85.699219-85.703124zm0 0"></path>
                    <path d="m283 400.949219-262.699219.5c2.101563-39.300781 17.398438-75.199219 43.398438-101.898438 27.703125-28.5 65.203125-44.199219 105.5-44.199219h.300781c38.152344-.199218 74.882812 14.472657 102.402344 40.898438 3.972656 3.8125 10.289062 3.675781 14.097656-.300781 3.8125-3.976563 3.675781-10.289063-.300781-14.097657-31.253907-30.019531-72.964844-46.695312-116.296875-46.5h-.300782c-45.800781.097657-88.300781 17.898438-119.800781 50.296876-31.898437 32.703124-49.3984372 77.402343-49.300781 125.902343.015625 5.515625 4.484375 9.984375 10 10l273-.5c5.550781 0 10.050781-4.5 10.050781-10.050781s-4.5-10.050781-10.050781-10.050781zm0 0"></path>
                    <path d="m384.800781 327.449219h-61c-5.523437 0-10 4.476562-10 10 0 5.523437 4.476563 10 10 10h61c5.523438 0 10-4.476563 10-10 0-5.523438-4.476562-10-10-10zm0 0"></path>
                    <path d="m352.800781 364.050781h-29c-5.523437 0-10 4.476563-10 10 0 5.523438 4.476563 10 10 10h29c5.523438 0 10-4.476562 10-10 0-5.523437-4.476562-10-10-10zm0 0"></path>
                  </g>
                  <path d="m454.300781 349.648438c.011719-43.453126-28.035156-81.945313-69.402343-95.25-41.371094-13.304688-86.597657 1.621093-111.917969 36.9375-25.320312 35.316406-24.945313 82.941406.933593 117.851562 25.875 34.910156 71.332032 49.121094 112.488282 35.164062l49.699218 8.699219c.5625.078125 1.128907.113281 1.699219.097657 3.34375-.019532 6.460938-1.707032 8.304688-4.496094 1.847656-2.789063 2.183593-6.316406.894531-9.402344l-12.597656-29.699219c5.433594-7.152343 9.839844-15.027343 13.097656-23.402343 4.496094-11.644532 6.800781-24.015626 6.800781-36.5zm-25.5 29.101562c-3.261719 8.261719-7.855469 15.929688-13.601562 22.699219-2.488281 2.871093-3.109375 6.914062-1.597657 10.402343l7.800782 18.296876-34.101563-6c-.5625-.082032-1.132812-.113282-1.699219-.097657-1.195312-.003906-2.378906.199219-3.5.597657-32.777343 12.148437-69.648437 1.601562-91.046874-26.039063-21.398438-27.640625-22.371094-65.972656-2.402344-94.664063 19.96875-28.691406 56.253906-41.09375 89.605468-30.625 33.351563 10.464844 56.046876 41.375 56.042969 76.328126.03125 9.964843-1.832031 19.839843-5.5 29.101562zm0 0"></path>
                </svg>
              </div>
              <h2>{servicesPage?.cards?.[4]?.title ?? "Consultancy"}</h2>
              <p>
                {servicesPage?.cards?.[4]?.description ??
                  "I help clients plan their websites and digital projects by discussing their goals, reviewing their ideas, and recommending practical next steps."}
              </p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div
              className="card1"
              variants={fadeUp}
              onAnimationComplete={() => setReady(true)}
              whileHover={ready ? { y: -12 } : undefined}
              whileTap={ready ? { y: -12 } : undefined}
              transition={{ duration: 0.5 }}
            >
              <div>
                <svg
                  style={{ color: "#10c4ff" }}
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  height="50px"
                  viewBox="-40 0 400 400.005"
                  width="100px"
                  className="svg replaced-svg"
                >
                  <path
                    d="m84.816406 350.003906c-19.152344 0-34.675781-15.523437-34.675781-34.675781v-305.324219h-5.324219c-19.152344 0-34.675781 15.527344-34.675781 34.675782v310.648437c0 19.152344 15.523437 34.675781 34.675781 34.675781h230.375c19.148438 0 34.675782-15.523437 34.675782-34.675781v-5.324219zm0 0"
                    fill="transparent"
                  ></path>
                  <path d="m205.191406 276.546875c-3.886718-.003906-7.421875-2.257813-9.0625-5.785156-1.640625-3.523438-1.085937-7.679688 1.417969-10.65625l22.457031-26.683594-22.460937-26.683594c-3.488281-4.230469-2.917969-10.480469 1.273437-14.011719 4.195313-3.53125 10.453125-3.023437 14.027344 1.132813l27.878906 33.125c3.132813 3.722656 3.132813 9.15625 0 12.878906l-27.875 33.121094c-1.898437 2.261719-4.703125 3.566406-7.65625 3.5625zm0 0"></path>
                  <path d="m114.8125 276.546875c-2.953125.003906-5.753906-1.300781-7.652344-3.5625l-27.882812-33.121094c-3.132813-3.722656-3.132813-9.15625 0-12.878906l27.882812-33.125c3.570313-4.15625 9.828125-4.664063 14.023438-1.132813 4.195312 3.53125 4.761718 9.78125 1.273437 14.011719l-22.453125 26.683594 22.457032 26.683594c2.503906 2.972656 3.058593 7.128906 1.417968 10.65625-1.640625 3.523437-5.175781 5.78125-9.0625 5.78125zm0 0"></path>
                  <g>
                    <path d="m151.585938 298.628906c-5.527344 0-10.007813-4.476562-10.011719-10-.003907-.507812.035156-1.007812.109375-1.507812l16.859375-110.398438c.835937-5.460937 5.9375-9.210937 11.398437-8.378906 5.457032.835938 9.207032 5.9375 8.375 11.398438l-16.859375 110.398437c-.746093 4.875-4.9375 8.480469-9.871093 8.488281zm0 0"></path>
                    <path d="m319.878906 91.214844s-.035156-.007813-.035156-.011719c-.039062-.335937-.097656-.671875-.175781-1.003906 0-.007813-.007813-.011719-.011719-.015625-.070312-.328125-.160156-.652344-.257812-.96875-.011719-.03125-.027344-.0625-.039063-.101563-.09375-.285156-.199219-.566406-.320313-.839843-.027343-.066407-.0625-.132813-.097656-.199219-.109375-.234375-.222656-.464844-.347656-.691407-.050781-.09375-.109375-.183593-.167969-.277343-.113281-.1875-.226562-.375-.351562-.558594-.078125-.105469-.160157-.210937-.238281-.316406-.121094-.15625-.242188-.316407-.371094-.464844-.089844-.109375-.1875-.210937-.285156-.316406-.132813-.140625-.265626-.277344-.398438-.414063-.042969-.039062-.082031-.085937-.125-.128906l-88.902344-82.246094c-.066406-.066406-.144531-.121094-.214844-.183594-.121093-.101562-.242187-.207031-.367187-.304687-.125-.101563-.242187-.1875-.367187-.277344-.125-.089843-.269532-.195312-.40625-.285156-.121094-.078125-.246094-.148437-.371094-.222656-.152344-.089844-.300782-.175781-.460938-.257813-.117187-.0625-.234375-.117187-.355468-.171875-.167969-.078125-.335938-.160156-.507813-.226562-.121094-.050781-.238281-.089844-.359375-.132813-.179688-.0625-.355469-.128906-.539062-.183594-.128907-.035156-.257813-.066406-.386719-.097656-.179688-.046875-.351563-.09375-.535157-.128906-.164062-.03125-.332031-.050781-.5-.074219-.144531-.0234372-.292968-.050781-.441406-.0624998-.324218-.03125-.648437-.0507812-.976562-.0507812h-176.148438c-24.691406.015625-44.722656 19.992188-44.81249975 44.683594v310.644531c.08984375 24.6875 20.12109375 44.660156 44.81249975 44.675781h230.375c24.6875-.015625 44.71875-19.988281 44.8125-44.675781v-263.074219c-.023437-.347656-.066406-.695312-.125-1.039062zm-88.875-58.335938 53.328125 49.125h-46.03125c-3.921875.113282-7.1875-2.976562-7.296875-6.898437 0-.066407 0-.132813 0-.191407zm44.1875 347.125h-230.375c-13.648437-.003906-24.734375-11.027344-24.8125-24.675781v-310.644531c.078125-13.648438 11.164063-24.675782 24.8125-24.679688h166.1875v54.910156c.019532 14.980469 12.179688 27.109376 27.160156 27.089844h61.839844v253.324219c-.082031 13.648437-11.164062 24.671875-24.8125 24.675781zm0 0"></path>
                  </g>
                </svg>
              </div>
              <h2>{servicesPage?.cards?.[5]?.title ?? "web development"}</h2>
              <p>
                {servicesPage?.cards?.[5]?.description ??
                  "I design clean, responsive websites that help businesses present themselves professionally online. I focus on clear layouts, easy navigation, and designs that work smoothly on phones, tablets, and computers."}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Experience Heading */}
      <motion.div
        className="container text-center px-3"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        onAnimationComplete={() => setReady(true)}
        whileHover={ready ? { y: -12 } : undefined}
        transition={{ duration: 0.5 }}
        whileTap={ready ? { y: -12 } : undefined}
      >
        <h4 style={{ color: "#00c0ff" }}>
          {servicesPage?.experienceHeading ?? "Experience"}
        </h4>

        <h1 className="section-title">
          {servicesPage?.experienceTitle ?? "I Worked for Some Companies"}
        </h1>
      </motion.div>

      {/* Experience and Education */}
      <section className="container py-5 text-white">
        <motion.div
          className="row gy-5 gx-lg-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          onAnimationComplete={() => setReady(true)}
          whileHover={ready ? { y: -12 } : undefined}
          whileTap={ready ? { y: -12 } : undefined}
          transition={{ duration: 0.5 }}
        >
          {/* Experience */}
          <motion.div
            className="col-12 col-lg-6 text-center text-lg-start"
            variants={staggerContainer}
          >
            <h2 className="mb-4">Experience</h2>

            <motion.div className="timeline-item" variants={fadeUp}>
              <h3>
                {servicesPage?.experienceItems?.[0]?.title ??
                  "Frontend Web Developer"}
              </h3>
              <p className="text-white-50">
                {servicesPage?.experienceItems?.[0]?.organization ??
                  "Devicon Software House"}
                {" | "}
                {servicesPage?.experienceItems?.[0]?.period ??
                  "22, Sept, 2023 - 2, June, 2024"}
              </p>
              <p className="text-white-50">
                {servicesPage?.experienceItems?.[0]?.description ??
                  "Doing my job as a frontend developer in React Js in Devicon Software House."}
              </p>
            </motion.div>

            <motion.div className="timeline-item" variants={fadeUp}>
              <h3>
                {servicesPage?.experienceItems?.[1]?.title ??
                  "Frontend Web Developer"}
              </h3>
              <p className="text-white-50">
                {servicesPage?.experienceItems?.[1]?.organization ??
                  "Devicon Software House"}
                {" | "}
                {servicesPage?.experienceItems?.[1]?.period ??
                  "22, Sept, 2023 - 2, June, 2024"}
              </p>
              <p className="text-white-50">
                {servicesPage?.experienceItems?.[1]?.description ??
                  "Doing my job as a frontend developer in React Js in Devicon Software House."}
              </p>
            </motion.div>
          </motion.div>

          {/* Education */}
          <motion.div
            className="col-12 col-lg-6 text-center text-lg-start"
            variants={staggerContainer}
          >
            <h2 className="mb-4">
              {servicesPage?.educationHeading ?? "Education"}
            </h2>

            <motion.div className="timeline-item" variants={fadeUp}>
              <h3>
                {servicesPage?.educationItems?.[0]?.title ??
                  "BS Computer Science"}
              </h3>

              <p className="text-white-50">
                {servicesPage?.educationItems?.[0]?.organization ??
                  "Khwaja Fareed University of Engineering and IT"}
                {" | "}
                {servicesPage?.educationItems?.[0]?.period ?? "2020–2024"}
              </p>

              <p className="text-white-50">
                {servicesPage?.educationItems?.[0]?.description ??
                  "Web Programming, Java (OOP), C++, C# and many other programming languages. Last semester completed my Final Year Project (Loan Approval Prediction Portal Using AI)."}
              </p>
            </motion.div>

            <motion.div className="timeline-item" variants={fadeUp}>
              <h3>
                {servicesPage?.educationItems?.[1]?.title ??
                  "FSc (Pre-Engineering)"}
              </h3>

              <p className="text-white-50">
                {servicesPage?.educationItems?.[1]?.organization ??
                  "Govt. Postgraduate (Boys) College, Muzaffargarh"}
                {" | "}
                {servicesPage?.educationItems?.[1]?.period ?? "2018–2020"}
              </p>

              <p className="text-white-50">
                {servicesPage?.educationItems?.[1]?.description ??
                  "My major subjects in Pre-Engineering are Mathematics, Chemistry, and Physics."}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}

export default Services;
