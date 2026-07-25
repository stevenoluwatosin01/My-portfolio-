import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { TbStarFilled, TbQuote } from 'react-icons/tb';
import { testimonials } from '../../data/testimonials';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './TestimonialSlider.css';

export default function TestimonialSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={28}
      slidesPerView={1}
      loop
      autoplay={{ delay: 5500, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation
      breakpoints={{
        768: { slidesPerView: 2 },
        1100: { slidesPerView: 3 },
      }}
      className="testimonial-slider"
    >
      {testimonials.map(({ id, name, role, avatar, quote, rating }) => (
        <SwiperSlide key={id}>
          <div className="testimonial-card">
            <TbQuote className="testimonial-card__quote-icon" aria-hidden="true" />
            <div className="testimonial-card__stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <TbStarFilled key={i} className={i < rating ? 'is-filled' : 'is-empty'} />
              ))}
            </div>
            <p className="testimonial-card__quote">&ldquo;{quote}&rdquo;</p>
            <div className="testimonial-card__author">
              <img src={avatar} alt={name} loading="lazy" />
              <div>
                <h4>{name}</h4>
                <span>{role}</span>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
