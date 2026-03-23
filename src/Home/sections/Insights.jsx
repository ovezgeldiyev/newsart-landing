import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
import { useInView } from "react-intersection-observer";
import FadeRight from "../../Base/FadeRight";
const insightsList = [
  {
    id: "1",
    bg: "/images/insights/bg-1.png",
    image: "/images/insights/1.png",
    title: "Current Trend Insights",
    text: (
      <>
        Access <strong> up-to-date</strong> trends in the handmade and
        print-on-demand markets, starting with Etsy and expanding to other
        platforms
      </>
    ),
  },
  {
    id: "2",
    bg: "/images/insights/bg-2.png",
    image: "/images/insights/2.png",
    title: "earning history",
    text: (
      <>
        Prioritize your efforts to reach new profit heights - we don't just show
        you what's popular, we reveal how much you can potentially{" "}
        <strong>earn from each trend</strong>
      </>
    ),
    addClass: "rev",
  },
  {
    id: "3",
    bg: "/images/insights/bg-3.png",
    image: "/images/insights/3.png",
    title: "Product Creation Boost",
    text: (
      <>
        Maximize your sales with a few clicks by generating
        <strong> customer-targeted </strong> product names, persuasive
        descriptions, on-point tags, and{" "}
        <strong> price-point suggestions</strong>.
        <br /> <br />
        Save time and transform trends into products swiftly, boosting your
        productivity and sales potential.
      </>
    ),
    addClass: "last",
  },
];
export default function Insights() {
  return (
    <section className="insights">
      <div className="insightsHead">
        <div className="auto__container">
          <div className="insightsHead__inner">
            <h2>
              Embrace the Power of Data-Driven{" "}
              <FadeRight delay={0.4}>insights</FadeRight>
            </h2>
            <p className="big">
              Newst.art gives you an <b>unfair advantage</b> over the
              competition by revealing exactly what's selling right now.
            </p>
          </div>
        </div>
      </div>
      <div className="insights__inner">
        {insightsList.map((item, index) => {
          return <InsightsItem {...item} key={index} />;
        })}
      </div>
      <div className="insightsFoot">
        <div className="auto__container">
          <div className="insightsFoot__inner">
            <button type="button" className="button primary">
              try yourself
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
const InsightsItem = (props) => {
  let insights = useRef(null);
  const [ref, inView, entry] = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });
  const { scrollYProgress } = useScroll({
    target: insights,
    offset: ["start end", "end start"],
  });
  const x1 = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const x2 = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <div
      className={
        "insightsItem " +
        (props.addClass === "rev"
          ? "rev"
          : props.addClass === "last"
          ? "last"
          : "")
      }
      ref={insights}
    >
      <div className="insightsItem__bg">
        <img src={props.bg} alt="" />
        <motion.div
          style={{ x: props.addClass === "rev" ? x2 : x1 }}
          className="insightsItem__image"
        >
          <img src={props.image} alt="" />
        </motion.div>
      </div>
      <div className="auto__container">
        <div className="insightsItem__inner">
          <motion.div
            animate={inView ? "visible" : "hidden"}
            variants={{
              visible: { opacity: 1, x: 0 },
              hidden: {
                opacity: 0,
                x: props.addClass === "rev" ? -50 : 50,
              },
            }}
            ref={ref}
            transition={{
              delay: 0.2,
              duration: 0.6,
              ease: "easeOut",
            }}
            className="insightsItem__content big"
          >
            <h3>{props.title}</h3>
            <p>{props.text}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
