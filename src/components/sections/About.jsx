
import { motion } from "framer-motion";
import { redirectToAppStore } from "../../services/appService";

import featureIcon1 from "../../assets/icons/Vector-1.png";
import featureIcon2 from "../../assets/icons/Vector-2.png";
import featureIcon3 from "../../assets/icons/Vector-3.png";
import featureIcon4 from "../../assets/icons/Vector-8.png";
import { SplitText, TiltCard } from "../common/Animations";

const features = [
  {
    number: "01",
    icon: featureIcon1,
    title: "See the bigger picture",
    description:
      "Bring project details and supporting information together instead of searching across scattered notes.",
  },
  {
    number: "02",
    icon: featureIcon2,
    title: "Understand your costs",
    description:
      "Organize bids, track actual costs and review variances as your project takes shape.",
  },
  {
    number: "03",
    icon: featureIcon3,
    title: "Know what comes next",
    description:
      "Keep schedules, daily tasks and the people doing the work in view.",
  },
  {
    number: "04",
    icon: featureIcon4,
    title: "Ask The Builder",
    description:
      "Get answers from builders and AI to real questions, right from your phone.",
  },
];

const About = () => {
  const handleAppRedirect = () => {
    redirectToAppStore();
  };

  return (
    <section className="w-full bg-[#F8F7F3]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-12 md:py-16 lg:py-20">

        {/* TOP CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 mb-8 md:mb-10">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#7771D5] text-[12px] sm:text-[14px] font-semibold uppercase tracking-[1.5px] mb-3">
              Meet Owner Builder Software
            </p>

            <h2 className="font-['Georgia',serif] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] font-normal leading-[1.15] text-[#303030] max-w-[430px]">
              <SplitText text="One place for the many parts of building." />
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <p className="text-[#666666] text-[12px] sm:text-[15px] leading-[1.7]">
              A house is built through many connected decisions.
              Owner Builder Software is a construction and real-estate project
              platform that gives those decisions a home — from plans to the first
              estimate to the final punch list.{" "}
              {/* <span className="font-bold">Got real questions?</span> */}
            </p>

            {/* <Link
              to="/about"
              className="group text-[11px] sm:text-[15px] font-medium inline-flex items-center gap-2 text-[#20244F] mt-4 hover:text-[#7771D5] transition-colors"
            >
              The thinking behind Owner Builder

              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link> */}
          </motion.div>

        </div>

        {/* FEATURE CARDS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {features.map((feature) => (
            <TiltCard
              key={feature.number}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
                hover: { y: -5 },
              }}
              transition={{ duration: 0.6 }}
              whileHover="hover"
              className="bg-white border border-gray-100 rounded-md p-4 sm:p-4 md:p-5 min-h-[145px] transition-shadow duration-300 hover:shadow-md"
            >
              {/* ICON ANIMATION */}
              <div className="mb-3">
                <motion.img
                  src={feature.icon}
                  alt={`${feature.title} icon`}
                  className="w-5 h-5 object-contain"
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

              {/* CARD TITLE */}
              {feature.number === "04" ? (
                <button
                  type="button"
                  onClick={handleAppRedirect}
                  aria-label="Ask The Builder - Open app"
                  className="
                    group
                    inline-flex items-center gap-2
                    text-[#20244F]
                    text-[13px] sm:text-[16px]
                    font-semibold leading-snug mb-2
                    cursor-pointer
                    hover:text-[#7771D5]
                    transition-all duration-300
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#7771D5]
                    focus-visible:ring-offset-2
                    rounded-sm
                  "
                >
                  <span className="relative">
                    {feature.title}
                    <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-[#7771D5] transition-all duration-300 group-hover:w-full" />
                  </span>

                  <span
                    className="
                      inline-block
                      transition-transform duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  >
                    ↗
                  </span>
                </button>
              ) : (
                <h3 className="text-[#20244F] text-[13px] sm:text-[16px] font-semibold leading-snug mb-2">
                  {feature.title}
                </h3>
              )}

              {/* CARD DESCRIPTION */}
              <p className="text-[#666666] text-[11px] sm:text-[14px] leading-[1.6]">
                {feature.description}
              </p>
            </TiltCard>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
