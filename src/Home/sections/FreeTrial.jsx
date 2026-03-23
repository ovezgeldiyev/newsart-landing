import React from "react";
import { tickIconWhite } from "../../Base/SVG";
import FadeIn from "../../Base/FadeIn";
import FadeUp from "../../Base/FadeUp";
import FadeRight from "../../Base/FadeRight";

export default function FreeTrial() {
  return (
    <div className="price">
      <FadeUp delay={0.2}>
        <h2>
          Overachieve with competent <FadeRight delay={0.4}>partner</FadeRight>
        </h2>
      </FadeUp>
      <div className="price__head">
        <div className="price__head-bg">
          <img src={process.env.PUBLIC_URL + "/images/price.jpg"} alt="price" />
        </div>
        <FadeIn delay={0.4} className="price__head-text">
          <p className="big">
            Newst.art bridges the gap between your{" "}
            <strong>artistic vision</strong> and{" "}
            <strong>commercial success.</strong>
          </p>
          <p className="big">
            Start your <strong>free 7-day trial</strong> today and don't let
            another masterpiece go unnoticed.
          </p>
        </FadeIn>
      </div>
      <div className="auto__container">
        <div className="price__inner sm">
          <div className="priceTrial">
            <div className="priceTrial__bg">
              <img src="/images/pattern-big.png" alt="" />
            </div>
            <div className="priceTrial__inner">
              <h3>Free Trail</h3>
              <ul>
                <li>
                  {tickIconWhite}
                  <p>
                    Explore <strong>Top earning</strong> trends
                  </p>
                </li>
                <li>
                  {tickIconWhite}
                  <p>
                    Dive into trends’ and products’
                    <strong>sales charts</strong>
                  </p>
                </li>
                <li>
                  {tickIconWhite}
                  <p>
                    <strong>Generate</strong> best-selling products details
                  </p>
                </li>
                <li>
                  {tickIconWhite}
                  <p>
                    save interesting <strong>product ideas</strong>
                  </p>
                </li>
              </ul>
              <div className="priceTrial__foot">
                <button type="button" className="button uniq">
                  7 days for fee
                </button>
                <p className="sm">Later</p>
                <div className="priceTrial__foot-row">
                  <div className="priceTrial__price">
                    <h5>
                      <sup>$</sup>
                      29
                    </h5>
                    <span>/</span>
                    <p className="sm">
                      month <br /> annually
                    </p>
                  </div>
                  <p className="sm">or</p>
                  <div className="priceTrial__price">
                    <h5>
                      <sup>$</sup>
                      34
                    </h5>
                    <span>/</span>
                    <p className="sm">
                      month <br />
                      monthly
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="priceSummary">
            <div className="priceSummary__inner">
              <div className="priceSummary__content">
                <h3>Summary</h3>

                <div className="priceSummary__item">
                  <h6 className="sm">Free Trial</h6>
                  <h6 className="sm">$0</h6>
                </div>
                <div className="priceSummary__item gray">
                  <h6 className="sm">Days</h6>
                  <h6 className="sm">x7</h6>
                </div>
                <div className="priceSummary__total">
                  <h6 className="sm">total</h6>
                  <h6 className="sm">$0</h6>
                </div>
                <button type="button" className="button primary">
                  Start now
                </button>
                <p className="sm">
                  By selecting the <span>START NOW</span> button you agree to
                  our Terms and Conditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
