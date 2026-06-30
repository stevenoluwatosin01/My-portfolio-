import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import {
  Navigation,
  Pagination,
  // Scrollbar,
  A11y,
  Autoplay,
  EffectFade,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
// import "swiper/css/scrollbar";
import "./Hero.css";
import hero1 from "../assets/header-1.jpg";
import hero2 from "../assets/header-5.jpg";
import hero3 from "../assets/header-6.jpg";

import { ChevronRight } from "lucide-react";

const Hero = () => {
  const slides = [
    {
      image: hero1,
      title: "Growth partners",
      desc: "Connect with top consultants hand-picked by Elixir consulting and finance.",
    },
    {
      image: hero2,
      title: "Expert Consultants",
      desc: " Over 10 years of experience in helping clients  finding comprehensive solutions.",
    },
    {
      image: hero3,
      title: "Helping Leaders",
      desc: "We look forward to help you in taking your company to new height.",
    },
  ];
  return (
    <div className="hero-container">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y, EffectFade]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        loop={true}
        pagination={{ clickable: true }}
        effect="fade"
        // scrollbar={{ draggable: false }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log("slide change")}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="hero-slide"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="hero-overlay">
                <div className="hero-content">
                  <h1>{slide.title}</h1>
                  <p>{slide.desc}</p>
                  <div className="hero-btns">
                    <button className="btn-read">
                      Read more
                      <ChevronRight size={16} strokeWidth={3} />{" "}
                    </button>
                    <button className="btn-contact">
                      Contact us <ChevronRight size={16} strokeWidth={3} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        {/* <SwiperSlide>
          <div
            className="hero-slide"
            style={{ backgroundImage: `url(${hero2})` }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1>Expert Consultants</h1>
                <p>
                  Over 10 years of experience in helping clients<br></br>
                  finding comprehensive solutions.
                </p>
                <div className="hero-btns">
                  <button className="btn-read">
                    Read more
                    <ChevronRight size={16} strokeWidth={3} />
                  </button>
                  <button className="btn-contact">
                    Contact us <ChevronRight size={16} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="hero-slide"
            style={{ backgroundImage: `url(${hero3})` }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1>Helping Leaders</h1>
                <p>
                  We look forward to help you in taking your
                  <br /> company to new height.
                </p>
                <div className="hero-btns">
                  <button className="btn-read">
                    Read more
                    <ChevronRight size={16} strokeWidth={3} />{" "}
                  </button>
                  <button className="btn-contact">
                    Contact us <ChevronRight size={16} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide> */}
      </Swiper>
    </div>
  );
};

export default Hero;
