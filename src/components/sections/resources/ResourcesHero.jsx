
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ResourcesHero = () => {
  return (
    <section className="w-full bg-[#F5F4F0] px-5 sm:px-8 lg:px-10">

      <div className="max-w-[1200px] mx-auto py-10 sm:py-14 lg:py-16">

        <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] gap-7 md:gap-10 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#7771D5] text-[10px] sm:text-[14px] font-semibold uppercase tracking-[1.5px] mb-3">
              Home / Resources
            </p>

            <h1 className="text-[#20244F] text-[32px] min-[380px]:text-[36px] sm:text-[38px] md:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-1px] font-normal [font-family:Georgia,serif]">
              Build your knowledge.
              <br />
              Then your home.
            </h1>

            <p className="text-[#777777] text-[12px] sm:text-[15px] leading-[1.7] mt-4 max-w-[580px]">
              Practical starting points for the decisions ahead. Explore planning ideas, organizational guides and proposed project documents.
            </p>
          </motion.div>

          {/* RIGHT INFORMATION CARD */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white border border-[#EAE8E2] p-5 sm:p-6"
          >
            <p className="text-[#20244F] text-[10px] sm:text-[14px] font-semibold uppercase tracking-[1.5px]">
              A considered starting point
            </p>

            <p className="text-[#777777] text-[11px] sm:text-[14px] leading-[1.7] mt-2">
             This library presents proposed editorial content for review and consideration. All content is intended to provide helpful insights and practical information for owner builders.
            </p>

            {/* <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#20244F] text-[11px] sm:text-[13px] font-medium mt-3 hover:text-[#7771D5] transition-colors"
            >
              Preview library / Not a download archive
            </Link> */}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ResourcesHero;
