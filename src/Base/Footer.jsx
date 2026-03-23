import React from "react";
import { Link } from "react-router-dom";
import { discord, facebook, instagram, twitter } from "./SVG";

export default function Footer() {
  return (
    <div className="footer">
      <div className="auto__container">
        <div className="footer__inner">
          <div className="footer__general">
            <Link to="" className="footer__logo">
              <img
                src={process.env.PUBLIC_URL + "/images/logoDark.svg"}
                alt="logo"
              />
            </Link>
            <a className="footer__general-link" href="">
              sayhi@newst.art
            </a>
          </div>
          <div className="footer__action">
            <Link to="">Terms of Use</Link>
            <Link to="">Privacy Policy</Link>
            <Link to="">DMCA Notice</Link>
          </div>
        </div>
        <div className="footer__base">
          <p className="sm">
            © Copyright 2024 <a href=""> newst.art</a>
          </p>
          <div className="footer__socials">
            <a href="">{instagram}</a>
            <a href="">{facebook}</a>
            <a href="">{twitter}</a>
            <a href="">{discord}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
