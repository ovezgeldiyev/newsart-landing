import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { useInView } from "react-intersection-observer";
import FadeRight from "../../Base/FadeRight";
const featureList = [
  {
    id: "1",
    title: "Data-Driven Products",
    icon: "/images/feature/icon1.png",
    text: "Outperform your competition by taking advantage of print-on-demand earning data collected from real products",
  },
  {
    id: "2",
    title: "Time-saving",
    icon: "/images/feature/icon2.png",
    text: "Don't trial and error anymore - the proven supply-demand insights and product creation tools are awaiting to improve and fasten your work",
  },
  {
    id: "3",
    title: "Multi-Platform Reach",
    icon: "/images/feature/icon3.png",
    text: "Aside from Etsy, we will soon provide insights from multiple marketplaces to help future-proof your business growth",
  },
  {
    id: "4",
    title: "Safe & secure",
    icon: "/images/feature/icon4.png",
    text: "Whether it’s you personal information, payment details or your product ideas, we protect your data and financial information",
  },
];
export default function Features() {
  let foot = useRef(null);
  const { scrollYProgress } = useScroll({
    target: foot,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  return (
    <div className="feature">
      <div className="feature__bg">
        <img src={process.env.PUBLIC_URL + "/images/feature/bg.png"} alt="bg" />
      </div>
      <div className="auto__container">
        <div className="feature__head">
          <h2>
            Easily Discover Handmade Art Design Trends that{" "}
            <FadeRight delay={0.4}>Sell</FadeRight>
          </h2>
          <p className="big">
            Newst.art will show you <strong> exactly what's trending</strong> on
            platforms like Etsy and the profits you can make. Stop guessing and
            use real-life data for your product planning and creation!
          </p>
        </div>
        <div className="feature__inner" ref={foot}>
          <div className="feature__row">
            {featureList.map((item, index) => {
              return <FeatureItem {...item} key={index} index={index} />;
            })}
          </div>
        </div>
      </div>
      <div className="feature__foot">
        <motion.button
          type="button"
          className="button primary"
          style={{ y: y1 }}
        >
          start now
        </motion.button>
      </div>
    </div>
  );
}
const FeatureItem = (props) => {
  const [ref, inView, entry] = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });
  return (
    <motion.div
      className="featureItem"
      animate={inView ? "visible" : "hidden"}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: {
          opacity: 0,
          y: 50,
        },
      }}
      ref={ref}
      transition={{
        delay: props.index * 0.2,
        duration: 0.6,
        ease: "easeOut",
      }}
    >
      <div className="featureItem__palete">
        <img
          src={process.env.PUBLIC_URL + "/images/feature/palette.png"}
          alt="palette"
        />
      </div>
      <div className="featureItem__icon">
        <img src={process.env.PUBLIC_URL + props.icon} alt="icon" />
      </div>
      <div className="featureItem__content">
        <h3>{props.title}</h3>
        <p>{props.text}</p>
      </div>
    </motion.div>
  );
};
