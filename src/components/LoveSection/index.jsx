import "./index.css";

import { Container } from "react-bootstrap";

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const videos = [
  {
    id: 1,
    video: "/rainbow.mp4",
  },
  {
    id: 2,
    video: "/rainbow.mp4",
  },
  {
    id: 3,
    video: "/rainbow.mp4",
  },
  {
    id: 4,
    video: "/rainbow.mp4",
  },
];

const LoveSection = () => {
  return (
    <section className="love-section">

      <Container>

        <h1 className="love-heading">
          Why You’ll Love Rainbow
        </h1>


        <div className="love-tabs">

          <button className="tab-btn">
            Parent
          </button>

          <button className="tab-btn active-tab">
            Student
          </button>

          <button className="tab-btn">
            Faculty
          </button>

        </div>

        {/* Carousel */}

        <Swiper
          modules={[Navigation]}
          slidesPerView={1.4}
          centeredSlides={true}
          loop={true}
          spaceBetween={25}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          breakpoints={{
            768: {
              slidesPerView: 2.2,
            },
            992: {
              slidesPerView: 2.6,
            },
          }}
          className="love-swiper"
        >

          {videos.map((item) => (
            <SwiperSlide key={item.id}>

              <div className="video-card">

                <video
                  controls
                  className="love-video"
                >
                  <source
                    src={item.video}
                    type="video/mp4"
                  />
                </video>

              </div>

            </SwiperSlide>
          ))}

        </Swiper>

        {/* Custom Arrows */}

        <div className="custom-navigation">

          <button className="custom-prev nav-btn">
            <FaArrowLeft />
          </button>

          <button className="custom-next nav-btn active-nav">
            <FaArrowRight />
          </button>

        </div>

      </Container>

    </section>
  );
};

export default LoveSection;