import React from "react";
import Intro from "./sections/Intro";
import Features from "./sections/Features";
import Shape from "./sections/Shape";
import Faq from "./sections/Faq";
import Price from "./sections/Price";
import About from "./sections/About";
import Dummy from "./sections/Dummy";
import Insights from "./sections/Insights";
import FreeTrial from "./sections/FreeTrial";

export default function Home() {
  return (
    <>
      <div className="anchor" id="browse"></div>
      {/* <Dummy /> */}
      <Intro />
      <div className="anchor" id="about"></div>
      <Features />
      <Insights />
      <About />
      <Shape />
      {/* <Price /> */}
      <div className="anchor" id="pricing"></div>
      <FreeTrial />
      <div className="anchor" id="faq"></div>
      <Faq />
    </>
  );
}
