import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
import FadeRight from "../../Base/FadeRight";
const aboutList = [
  {
    id: "1",
    title: "Stop Chasing Trends",
    text: "Get a head start on the competition with real-time insights into what's hot right now in the handmade art market",
    image: "/images/about/1.jpg",
  },
  {
    id: "2",
    uniq: true,
    title: (
      <>
        Replace Randomness <br /> with Purpose
      </>
    ),
    text: "Newst.art gives you the data you need to make informed decisions, so every brushstroke, stitch, or design choice is a step towards success",
    image: "/images/about/2.jpg",
  },
  {
    id: "3",
    title: (
      <>
        From Artist <br /> to Entrepreneur
      </>
    ),
    text: "We provide you the tools and knowledge to take charge of your business, build a loyal following, and achieve the financial freedom you deserve",
    image: "/images/about/3.jpg",
  },
];
export default function About() {
  let foot = useRef(null);
  const { scrollYProgress } = useScroll({
    target: foot,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  return (
    <div className="about">
      <div className="auto__container">
        <div className="about__head">
          <h2>
            Fuel Your <FadeRight delay={0.2}>Creativity</FadeRight>, Not Your
            Frustrations
          </h2>
          <p className="big">
            Newst.art empowers you to create art that sells, effortlessly
            aligning your passion with profit
          </p>
        </div>
      </div>
      <div className="about__inner">
        {aboutList.map((item, index) => {
          return <AboutItem {...item} key={index} />;
        })}
      </div>
      <div className="about__foot" ref={foot}>
        <div className="auto__container">
          <motion.div style={{ y: y1 }} className="about__foot-inner">
            <p className="big">
              Stop wondering if your products will find their demand. Join
              newst.art and connect your art with its audience. One best-selling
              design at a time.
            </p>
            <button type="button" className="button primary">
              try yourself
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
const AboutItem = (props) => {
  let container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });
  const x1 = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const x2 = useTransform(scrollYProgress, [0, 1], [200, 0]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  return (
    <div className="aboutItem" ref={container}>
      <div className="auto__container">
        <div className="aboutItem__content">
          <div className="aboutItem__pattern">
            <img
              src={process.env.PUBLIC_URL + "/images/about/pattern.png"}
              alt="pattern"
            />
          </div>
          <motion.div style={{ y: y1 }} className="aboutItem__content-inner">
            <h3>{props.title}</h3>
            <p>{props.text}</p>
          </motion.div>
        </div>
      </div>

      <motion.div
        style={props.uniq ? { x: x2 } : { x: x1 }}
        className="aboutItem__image"
      >
        <img src={process.env.PUBLIC_URL + props.image} alt="about" />
      </motion.div>
    </div>
  );
};
