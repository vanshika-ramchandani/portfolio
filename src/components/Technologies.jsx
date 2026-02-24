import { RiReactjsLine } from "react-icons/ri";
import { SiJavascript, SiPhp, SiFlask, SiMysql, SiPostgresql, SiWordpress } from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologies = () => {
  return (
    <div className="border-b border-neutral-900 pb-24">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h1>

      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {/* HTML */}
        <motion.div variants={iconVariants(2)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <FaHtml5 className="text-7xl text-orange-500" />
        </motion.div>

        {/* CSS */}
        <motion.div variants={iconVariants(2.5)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <FaCss3Alt className="text-7xl text-blue-500" />
        </motion.div>

        {/* JavaScript */}
        <motion.div variants={iconVariants(3)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <SiJavascript className="text-7xl text-yellow-400" />
        </motion.div>

        {/* React */}
        <motion.div variants={iconVariants(3.5)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <RiReactjsLine className="text-7xl text-cyan-400" />
        </motion.div>

        {/* PHP */}
        <motion.div variants={iconVariants(4)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <SiPhp className="text-7xl text-indigo-500" />
        </motion.div>

        {/* Flask */}
        <motion.div variants={iconVariants(3.5)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <SiFlask className="text-7xl text-gray-300" />
        </motion.div>

        {/* MySQL */}
        <motion.div variants={iconVariants(3)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <SiMysql className="text-7xl text-blue-600" />
        </motion.div>

        {/* PostgreSQL */}
        <motion.div variants={iconVariants(2.5)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <SiPostgresql className="text-7xl text-sky-700" />
        </motion.div>

        {/* WordPress */}
        <motion.div variants={iconVariants(2)} initial="initial" animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4">
          <SiWordpress className="text-7xl text-blue-400" />
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Technologies;