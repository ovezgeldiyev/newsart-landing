import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";

export default function Intro() {
  let intro = useRef(null);
  const { scrollYProgress } = useScroll({
    target: intro,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 2]);
  const x1 = useTransform(scrollYProgress, [0, 1], [40, 0]);
  return (
    <div className="intro" ref={intro}>
      <motion.div style={{ scale: scale, x: x1 }} className="intro__bg">
        <img src={process.env.PUBLIC_URL + "/images/intro.jpg"} alt="intro" />
      </motion.div>
      <div className="auto__container">
        <div className="intro__inner">
          <h1>Earn more with proven print-on-demand trends</h1>
        </div>
      </div>
    </div>
  );
}
