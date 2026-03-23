import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
const images = [
  "/images/hero/0.png",
  "/images/hero/1.png",
  "/images/hero/2.png",
  "/images/hero/3.png",
  "/images/hero/4.png",
  "/images/hero/5.png",
  "/images/hero/6.png",
  "/images/hero/7.png",
  "/images/hero/8.png",
  "/images/hero/9.png",
  "/images/hero/10.png",
  "/images/hero/11.png",
  "/images/hero/12.png",
];
export default function Dummy() {
  let container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [800, 0]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-800, 0]);
  const y3 = useTransform(scrollYProgress, [0, 1], [1200, 0]);
  const y4 = useTransform(scrollYProgress, [0, 1], [-1200, 0]);
  return (
    <div className="hero" ref={container}>
      <h1>Earn more with proven print-on-demand trends</h1>
      <div className="hero__inner">
        <HeroItem
          yConst={y1}
          images={[images[0], images[1], images[2], images[3]]}
        />
        <HeroItem
          yConst={y2}
          images={[images[4], images[5], images[6], images[7]]}
        />
        <HeroItem
          yConst={y3}
          images={[images[8], images[9], images[10], images[11]]}
        />
        <HeroItem
          yConst={y4}
          images={[images[12], images[1], images[12], images[11]]}
        />{" "}
        <HeroItem
          yConst={y1}
          images={[images[12], images[1], images[2], images[3]]}
        />
        {/* <HeroItem images={[images[4], images[5], images[6], images[7]]} /> */}
      </div>
    </div>
  );
}
const HeroItem = ({ images, yConst }) => {
  return (
    <motion.div style={{ y: yConst }} className="heroItem">
      {images.map((item, index) => {
        return (
          <div className="heroItem__image" key={index}>
            <img src={item} alt="" />
          </div>
        );
      })}
    </motion.div>
  );
};
