import React from "react";
import FadeUp from "../../Base/FadeUp";
import FadeIn from "../../Base/FadeIn";
import FadeRight from "../../Base/FadeRight";

export default function Shape() {
  return (
    <div className="shape">
      <div className="auto__container">
        <FadeUp delay={0.2}>
          <h2>
            Shape Your Future with Trend-Driven{" "}
            <FadeRight delay={0.4}>Art</FadeRight>
          </h2>
        </FadeUp>
        <div className="shape__inner">
          <FadeIn delay={0.4} className="shape__content">
            <p className="big">
              Thanks to newst.art the business side of things doesn’t have to be
              overwhelming.
            </p>
            <p className="big">
              Get carried away by that spark of <strong> creativity</strong>,
              the thrill of bringing your vision to life, the dream of{" "}
              <strong> sharing your art with the world</strong>, and remove the
              uncertainty that's shelving your ideas.
            </p>
          </FadeIn>
          <div className="shape__bg">
            <img
              src={process.env.PUBLIC_URL + "/images/shape.png"}
              alt="shape"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
