
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import vector1 from "../../../assets/icons/Vector.png";
import { TiltCard } from "../../common/Animations";

const API_URL =
  "https://api.ownerbuilderssoftware.com/api/admin/content/explore-topics";

const InformationSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH EXPLORE TOPICS API
  useEffect(() => {
    const controller = new AbortController();

    const fetchTopics = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          method: "GET",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch explore topics.");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setCards(result.data);
        } else {
          setCards([]);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Explore Topics API Error:", err);
          setError("Unable to load topics. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTopics();

    return () => controller.abort();
  }, []);

  // DYNAMIC FILTERS
  const categories = [
    ...new Set(cards.map((card) => card.topicName).filter(Boolean)),
  ];

  const filters = [
    { label: "All topics", value: "All" },
    ...categories.map((category) => ({
      label: category,
      value: category,
    })),
  ];

  // FILTER CARDS
  const filteredCards =
    activeCategory === "All"
      ? cards
      : cards.filter((card) => card.topicName === activeCategory);

  return (
    <section className="w-full bg-[#F4F2ED] px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[#1D1F6B] text-[10px] sm:text-[14px] font-semibold uppercase tracking-[1.5px] mb-4">
            Explore by topic
          </p>

          <h2 className="text-[#20244F] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] leading-[1.15] tracking-[-1px] font-normal max-w-[650px] [font-family:Georgia,serif]">
            The right information for the next decision.
          </h2>
        </motion.div>

        {/* TOPIC FILTERS */}
        {!loading && !error && cards.length > 0 && (
          <div
            role="group"
            aria-label="Filter by topic"
            className="flex items-center gap-2 overflow-x-auto mt-7 mb-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((filter) => {
              const isActive = activeCategory === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveCategory(filter.value)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-[3px] px-3 py-1.5 text-[11px] sm:text-[12px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-[#1D1F6B] text-white border border-[#1D1F6B]"
                      : "bg-white text-[#20244F]/70 border border-[#E4E1DA] hover:text-[#20244F]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="text-center py-12">
            <p className="text-[#20244F] text-sm">
              Loading topics...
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
        {!loading && !error && cards.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#777777] text-sm">
              No topics available at the moment.
            </p>
          </div>
        )}

        {/* INFORMATION CARDS */}
        {!loading && !error && filteredCards.length > 0 && (
          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
          >
            {filteredCards.map((card) => (
              <TiltCard
                key={card._id}
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0 },
                  hover: { y: -5 },
                }}
                transition={{ duration: 0.6 }}
                whileHover="hover"
                className="
                  bg-white
                  rounded-[10px]
                  p-5 sm:p-6
                  transition-shadow duration-300
                  hover:shadow-md
                "
              >
                {/* CATEGORY + ICON */}
                <div className="flex items-center justify-between">
                  <span className="text-[#1D1F6B] text-[10px] sm:text-[14px] font-semibold uppercase tracking-[1.5px]">
                    {card.topicName}
                  </span>

                  <motion.img
                    src={vector1}
                    alt=""
                    aria-hidden="true"
                    className="h-4 w-4 object-contain"
                    style={{ transformPerspective: 400 }}
                    variants={{
                      hover: {
                        rotateY: 360,
                        scale: 1.15,
                        transition: {
                          duration: 0.7,
                          ease: "easeInOut",
                        },
                      },
                    }}
                  />
                </div>

                {/* TITLE */}
                <h3 className="text-[#20244F] text-[13px] sm:text-[16px] font-semibold leading-[1.3] mt-5">
                  {card.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-[#777777] text-[11px] sm:text-[14px] leading-[1.7] mt-3">
                  {card.description}
                </p>

                {/* TAGS */}
                {card.tags?.length > 0 && (
                  <p className="text-[#8A8A98] text-[10px] sm:text-[12px] leading-[1.6] mt-4">
                    {card.tags.join(" • ")}
                  </p>
                )}

                {/* FOOTER */}
                <div className="mt-4 pt-4 border-t border-[#ECEAE4]">
                  {card.pdfUrl ? (
                    <a
                      href={card.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#20244F] text-[12px] font-medium hover:text-[#7771D5] transition-colors"
                    >
                      View guide
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="text-[#8A8A98] text-[12px]">
                      Guide coming soon
                    </span>
                  )}
                </div>
              </TiltCard>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default InformationSection;
