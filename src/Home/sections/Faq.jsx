import React, { useState } from "react";
import { chevronRight } from "../../Base/SVG";
import FadeIn from "../../Base/FadeIn";
import FadeInSpan from "../../Base/FadeInSpan";
const faqList = [
  {
    id: "1",
    question: "Some question",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "2",
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "3",
    question: "In laoreet ligula arcu?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "4",
    question: "Donec sed nisl quis metus fringilla commodo?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "5",
    question: "Donec gravida pretium elit, id sodales sapien viverra ut?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },

  {
    id: "6",
    question: "Phasellus ut imperdiet diam?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "7",
    question: "Mauris vitae mi est?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "8",
    question: "Morbi interdum tincidunt nibh, ac hendrerit neque?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "9",
    question:
      "Curabitur tincidunt efficitur mauris, ut posuere urna hendrerit sit amet?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "10",
    question: "Morbi pharetra tempus elit sit amet vehicula",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "11",
    question: "Ut pharetra sed risus quis dapibus?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
  {
    id: "12",
    question: "Nullam molestie placerat augue id ornare?",
    answer:
      "Aenean pretium lacinia enim. Suspendisse dictum, felis quis blandit scelerisque, libero neque vulputate ex, quis sagittis ante arcu rhoncus dui. Quisque convallis tortor eget erat cursus, eu dictum tortor faucibus.",
  },
];
export default function Faq() {
  const [faq, setFaq] = useState(null);
  return (
    <div className="faq">
      <div className="auto__container">
        <div className="faq__head">
          <h2>
            <FadeInSpan delay={0.2}>F</FadeInSpan>requently{" "}
            <FadeInSpan delay={0.2}>A</FadeInSpan>sked <br />
            <FadeInSpan delay={0.2}>Q</FadeInSpan>uestions
          </h2>
          <p className="big">
            If you have more inquiries <a href="">contact us</a> directly
          </p>
        </div>
        <div className="faq__inner">
          <div className="faq__bg">
            <img src={process.env.PUBLIC_URL + "/images/faq.png"} alt="faq" />
          </div>
          <div className="faq__content">
            <div className="faqItems">
              {faqList.map((item, index) => {
                return (
                  <FaqItem setFaq={setFaq} faq={faq} {...item} key={index} />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
const FaqItem = (props) => {
  return (
    <FadeIn delay={0.2} className="faqItem">
      <div
        className={"faqItem__title " + (props.faq === props.id ? "active" : "")}
        onClick={() => {
          if (props.faq !== props.id) {
            props.setFaq(props.id);
          } else {
            props.setFaq(null);
          }
        }}
      >
        {chevronRight}
        <h3>{props.question}</h3>
      </div>
      <div
        className={"faqItem__text " + (props.faq === props.id ? "active" : "")}
      >
        <p className="big">{props.answer}</p>
      </div>
    </FadeIn>
  );
};
