import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_BASE_URL } from "@/lib/apiBase";

function BlogDetails() {
  const { id } = useParams();

  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blogs/${id}`);

        if (!res.ok) {
          throw new Error(
            res.status === 404 ? "Blog nahi mila." : "Blog load nahi ho saka.",
          );
        }

        const data = await res.json();
        setSelectedBlog(data);
      } catch (err) {
        console.log("Error fetching blog:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-5">Blog load ho raha hai...</p>;
  }

  if (error || !selectedBlog) {
    return (
      <h2 className="text-center mt-5 px-3">{error || "Blog nahi mila."}</h2>
    );
  }
  return (
    <div className="container-fluid mt-4 mt-md-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          <h1 className="text-info text-break">{selectedBlog.title}</h1>

          <p className="text-light text-break">
            By {selectedBlog.author} |{" "}
            {new Date(selectedBlog.date).toLocaleDateString()}
          </p>

          <img
            src={selectedBlog.image}
            alt={selectedBlog.title}
            className="img-fluid rounded mb-4"
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              maxHeight: "400px",
              objectFit: "cover",
            }}
          />

          <p>{selectedBlog.description}</p>

          <div
            className="text-break"
            style={{
              whiteSpace: "pre-line",
              lineHeight: "1.8",
              fontSize: "clamp(1rem, 0.95rem + 0.3vw, 1.125rem)",
            }}
          >
            {selectedBlog.content}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogDetails;
