import React from "react";
import { tickIcon, tickIconGrad } from "../../Base/SVG";
import FadeUp from "../../Base/FadeUp";
import FadeIn from "../../Base/FadeIn";
import FadeRight from "../../Base/FadeRight";
const priceList = [
  {
    id: "1",
    popular: true,
    type: "Annual",
    list: [
      <>
        Explore <strong>Top earning</strong> trends
      </>,
      <>
        Dive into trends’ and products’ <strong>sales charts</strong>
      </>,
      <>
        <strong>Generate</strong> best-selling products details
      </>,
      <>
        save interesting <strong>product ideas</strong>
      </>,
    ],
    price: 29,
    addon: (
      <>
        <strong>Save 20%</strong> annually
      </>
    ),
  },
  {
    id: "2",
    popular: false,
    type: "monthly",
    list: [
      <>
        Explore <strong>Top earning</strong> trends
      </>,
      <>
        Dive into trends’ and products’ <strong>sales charts</strong>
      </>,
      <>
        <strong>Generate</strong> best-selling products details
      </>,
      <>
        save interesting <strong>product ideas</strong>
      </>,
    ],
    price: 34,
  },
];
export default function Price() {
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
            Start your <strong>subscription</strong> today and don't let another
            masterpiece go unnoticed.
          </p>
        </FadeIn>
      </div>
      <div className="auto__container">
        <div className="price__inner">
          {priceList.map((item, index) => {
            return <PriceItem {...item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
}
const PriceItem = (props) => {
  return (
    <div className={"priceItem " + (props.popular ? "active" : "")}>
      {props.popular && <div className="priceItem__type">popular choice</div>}
      <div className="priceItem__inner">
        <h3>{props.type}</h3>
        <ul>
          {props.list.map((item, index) => {
            return (
              <li key={index}>
                {tickIcon}
                <p>{item}</p>
              </li>
            );
          })}
          {props.addon && (
            <li>
              {tickIconGrad} {props.addon}
            </li>
          )}
        </ul>
      </div>
      <div className="priceItem__foot">
        <div className="priceItem__pattern">
          <img
            src={process.env.PUBLIC_URL + "/images/pattern.png"}
            alt="pattern"
          />
        </div>
        <div className="priceItem__price">
          <h3>
            <span>$</span> {props.price} <small> / month</small>
          </h3>
        </div>
        <button type="button" className="button black">
          start now
        </button>
      </div>
    </div>
  );
};
