
import { useEffect, useState } from "react";
import { getPolicyContent } from "../../services/contentService";

const PrivacyPolicy = () => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPolicyContent = async () => {
      try {
        const data = await getPolicyContent();
        setContent(data || "");
      } catch (err) {
        setError(err.message || "Failed to load content.");
      } finally {
        setLoading(false);
      }
    };

    fetchPolicyContent();
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-10">
      <div className="text-[#3D4056] text-[15px] leading-8 whitespace-pre-line break-words">
        {content}
      </div>
    </div>
  );
};

export default PrivacyPolicy;
