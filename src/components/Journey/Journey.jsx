import { motion } from "framer-motion";
import journey from "./journeyData";
import JourneyCard from "./JourneyCard";

export default function Journey() {
  return (
    <section
      id="journey"
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">
            MY JOURNEY
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            From Mathematics to
            <span className="text-blue-600">
              {" "}Software Engineering
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 leading-8">
            Every milestone has shaped my journey—from analytical thinking
            to building intelligent software solutions.
          </p>
        </motion.div>

        {/* Mathematics */}

        <div className="flex justify-center mb-12">
          <JourneyCard {...journey[0]} />
        </div>

        {/* Middle Row */}

        <div className="grid lg:grid-cols-3 gap-10 items-center mb-12">

          <div className="flex justify-center">
            <JourneyCard {...journey[1]} />
          </div>

          {/* Center */}

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-blue-400 blur-3xl opacity-30 scale-150"></div>

              <div className="relative w-44 h-44 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-8 border-white shadow-2xl flex flex-col items-center justify-center">

                <h2 className="text-4xl font-bold">
                  YOU
                </h2>

                <p className="text-center mt-2 text-sm">
                  Software Engineer
                </p>

              </div>

            </div>
          </motion.div>

          <div className="flex justify-center">
            <JourneyCard {...journey[2]} />
          </div>

        </div>

        {/* Bottom Row */}

        <div className="grid lg:grid-cols-3 gap-10">

          <div className="flex justify-center">
            <JourneyCard {...journey[3]} />
          </div>

          <div className="flex justify-center">
            <JourneyCard {...journey[4]} />
          </div>

          <div className="flex justify-center">
            <JourneyCard {...journey[5]} />
          </div>

        </div>

      </div>
    </section>
  );
}