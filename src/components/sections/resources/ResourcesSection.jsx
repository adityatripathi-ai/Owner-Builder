
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Document icon
import vector1 from "../../../assets/icons/Vector-22.png";

const API_URL =
  "https://api.ownerbuilderssoftware.com/api/admin/content/project-documents";

const ResourcesSection = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PROJECT DOCUMENTS API
  useEffect(() => {
    const controller = new AbortController();

    const fetchResources = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          method: "GET",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch project documents.");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setResources(result.data);
        } else {
          setResources([]);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Project Documents API Error:", err);
          setError("Unable to load documents. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchResources();

    return () => controller.abort();
  }, []);

  return (
    <section className="w-full bg-white px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-14 lg:pb-16">
      <div className="max-w-[1200px] mx-auto">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[#1D1F6B] text-[10px] sm:text-[14px] font-semibold uppercase tracking-[1.5px] mb-4">
            Project documents
          </p>

          <h2 className="text-[#20244F] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] leading-[1.15] tracking-[-1px] font-normal max-w-[680px] [font-family:Georgia,serif]">
            Useful structure. Approved files to follow.
          </h2>

          <p className="text-[#777777] text-[12px] sm:text-[15px] leading-[1.7] mt-5 max-w-[620px]">
            These proposed documents are not yet available. Final content,
            file formats and suitability will be confirmed before publication.
          </p>
        </motion.div>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-12">
            <p className="text-[#20244F] text-sm">
              Loading documents...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="text-center py-12">
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && resources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#777777] text-sm">
              No documents available at the moment.
            </p>
          </div>
        )}

        {/* DOCUMENT LIST */}
        {!loading && !error && resources.length > 0 && (
          <ul className="mt-10 sm:mt-12">
            {resources.map((resource, index) => (
              <motion.li
                key={resource._id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 sm:py-6 border-b border-[#ECEAE4]"
              >
                {/* LEFT CONTENT */}
                <div className="flex items-start gap-4">
                  <img
                    src={vector1}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 object-contain mt-1"
                  />

                  <div>
                    <p className="text-[#1D1F6B] text-[10px] sm:text-[13px] uppercase tracking-[1.5px] font-semibold">
                      {resource.projectTitle}
                    </p>

                    <h3 className="text-[#20244F] text-[13px] sm:text-[14px] font-semibold leading-[1.3] mt-1">
                      {resource.description}
                    </h3>

                    <p className="text-[#777777] text-[11px] sm:text-[13px] leading-[1.7] mt-1 max-w-[600px]">
                      {resource.projectDetail}
                    </p>
                  </div>
                </div>

                {/* DOWNLOAD BUTTON */}
                {resource.pdfUrl ? (
                  <a
                    href={resource.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="self-start sm:self-center shrink-0 rounded-[3px] border border-[#E6E3DA] bg-[#F4F2ED] px-4 py-2.5 text-[11px] sm:text-[13px] font-medium text-[#20244F] hover:bg-[#1D1F6B] hover:text-white transition-colors duration-300"
                  >
                    Download PDF ↗
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="self-start sm:self-center shrink-0 cursor-not-allowed rounded-[3px] border border-[#E6E3DA] bg-[#F4F2ED] px-4 py-2.5 text-[11px] sm:text-[13px] font-medium text-[#8A8A98]"
                  >
                    Download · Unavailable
                  </button>
                )}
              </motion.li>
            ))}
          </ul>
        )}

      </div>
    </section>
  );
};

export default ResourcesSection;
