import Lenis from "lenis";
import React, { useEffect, useState } from "react";
import { burgerIcon, closeIcon } from "./SVG";

export default function Header() {
  const [menu, setMenu] = useState(false);
  function changeLinkState() {
    const links = document.querySelectorAll(".link--anchor");
    const sections = document.querySelectorAll(".anchor");
    let index = sections.length;
    while (--index && window?.scrollY < sections[index]?.offsetTop) {}
    links.forEach((link) => link.classList.remove("active"));
    links[index]?.classList.add("active");
  }
  function changeLinkState2() {
    const links = document.querySelectorAll(".link--anchor2");
    const sections = document.querySelectorAll(".anchor");
    let index = sections.length;
    while (--index && window?.scrollY < sections[index]?.offsetTop) {}
    links.forEach((link) => link.classList.remove("active"));
    links[index]?.classList.add("active");
  }
  function scrollFunc() {
    let header = document.getElementById("header");
    if (window.scrollY >= 60) {
      header.classList.add("sticky");
    } else header.classList.remove("sticky");
  }
  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };
  useEffect(() => {
    window.addEventListener("scroll", function () {
      scrollFunc();
      changeLinkState();
      changeLinkState2();
    });
    return () => {
      window.removeEventListener("scroll", function () {
        scrollFunc();
        changeLinkState();
        changeLinkState2();
      });
    };
  }, []);
  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);
  return (
    <div className="header" id="header">
      <div className="header__bg">
        <img src="/images/header-bg.png" alt="" />
      </div>
      <div className="auto__container">
        <div className="header__inner">
          <div className="header__logo">
            <img
              src={process.env.PUBLIC_URL + "/images/logoDark.svg"}
              alt="logo"
            />
          </div>
          <div className={"nav " + (menu ? "active" : "")} onClick={close}>
            <div className="nav__inner">
              <div className="nav__links">
                <a
                  href="#browse"
                  className="nav__link link--anchor "
                  onClick={() => setMenu(false)}
                >
                  browse
                </a>
                <a
                  href="#about"
                  className="nav__link link--anchor"
                  onClick={() => setMenu(false)}
                >
                  About
                </a>
                <a
                  href="#pricing"
                  className="nav__link link--anchor"
                  onClick={() => setMenu(false)}
                >
                  Pricing{" "}
                </a>
                <a
                  href="#faq"
                  className="nav__link link--anchor"
                  onClick={() => setMenu(false)}
                >
                  Faq
                </a>
              </div>
              <div className="nav__action">
                <a href="#" className="nav__link">
                  join
                </a>
                <a href="#" className="nav__link">
                  login
                </a>
              </div>
            </div>
          </div>
          <div className={"nav uniq " + (menu ? "active" : "")} onClick={close}>
            <div className="nav__bg">
              <img
                src={process.env.PUBLIC_URL + "/images/menu-bg.png"}
                alt=""
              />
            </div>
            <div className="nav__inner">
              <div className="nav__inner-head ">
                <div className="nav__inner-logo">
                  <img
                    src={process.env.PUBLIC_URL + "/images/logoDark.svg"}
                    alt="logo"
                  />
                  <img
                    className="light"
                    src={process.env.PUBLIC_URL + "/images/logo.svg"}
                    alt="logo"
                  />
                </div>
                <div className="nav__inner-avatar">
                  <img
                    src={process.env.PUBLIC_URL + "/images/avatar.png"}
                    alt="logo"
                  />
                </div>
              </div>
              <div className="nav__inner-foot">
                <div className="nav__inner-row">
                  <div className="nav__links">
                    <a
                      href="#browse"
                      className="nav__link link--anchor2 "
                      onClick={() => setMenu(false)}
                    >
                      browse
                    </a>
                    <a
                      href="#about"
                      className="nav__link link--anchor2"
                      onClick={() => setMenu(false)}
                    >
                      About
                    </a>
                    <a
                      href="#pricing"
                      className="nav__link link--anchor2"
                      onClick={() => setMenu(false)}
                    >
                      Pricing{" "}
                    </a>
                    <a
                      href="#faq"
                      className="nav__link link--anchor2"
                      onClick={() => setMenu(false)}
                    >
                      Faq
                    </a>
                  </div>
                  <div className="nav__action">
                    <a href="#" className="nav__link">
                      join
                    </a>
                    <a href="#" className="nav__link">
                      login
                    </a>
                  </div>
                </div>
                <div
                  className="nav__inner-close"
                  onClick={() => {
                    setMenu(!menu);
                  }}
                >
                  {closeIcon}
                </div>
              </div>
            </div>
          </div>
          <div className="header__inner-buttons">
            <a href="#" className="header__inner-link">
              Browse
            </a>
            <div
              className={"burger " + (menu ? "active" : "")}
              onClick={() => {
                setMenu(!menu);
              }}
            >
              {burgerIcon}
            </div>
          </div>
          <div
            className="burger uniq"
            onClick={() => {
              setMenu(!menu);
            }}
          >
            {burgerIcon}
          </div>
        </div>
      </div>
    </div>
  );
}
