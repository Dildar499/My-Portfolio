import { useNavigate } from "react-router-dom";
import "./Blogs.css";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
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

// Animation for multiple cards
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

function Blogs() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blogs`);

        if (!res.ok) {
          throw new Error("Blogs load nahi ho sake");
        }

        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.log("Error fetching blogs:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <>
      {/* Blog Heading */}
      <motion.div
        className="container text-center mt-4 mt-md-5 px-3"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        onAnimationComplete={() => setReady(true)}
        whileHover={ready ? { y: -12 } : undefined}
        whileTap={ready ? { y: -12 } : undefined}
        transition={{ duration: 0.5 }}
      >
        <h4 style={{ color: "#00c0ff" }}>Blog</h4>
        <h1 className="section-title">Latest Blog Posts</h1>
      </motion.div>

      {/* Blog Cards */}
      <div className="container my-4 my-md-5">
        <motion.div
          className="row gy-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {loading && <p className="text-center">Blogs load ho rahe hain...</p>}

          {error && <p className="text-center text-danger">{error}</p>}

          {!loading && !error && blogs.length === 0 && (
            <p className="text-center">Abhi koi blog post nahi hai.</p>
          )}
          {blogs.map((blog, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={blog._id}>
              <motion.div
                className="card h-100 Blog-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                onAnimationComplete={() => setReady(true)}
              >
                <img
                  src={blog.image}
                  onClick={() => navigate(`/blogs/${blog._id}`)}
                  className="card-img-top blog-img"
                  alt={blog.title}
                  loading="lazy"
                />

                <div className="card-body d-flex flex-column">
                  <h5
                    className="card-title text-info"
                    onClick={() => navigate(`/blogs/${blog._id}`)}
                  >
                    {blog.title}
                  </h5>

                  <p className="card-text text-light">{blog.description}</p>

                  <p className="text-secondary">{blog.author}</p>

                  <button
                    className="btn btn-info mt-auto align-self-start"
                    onClick={() => navigate(`/blogs/${blog._id}`)}
                  >
                    Read More
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}

export default Blogs;
