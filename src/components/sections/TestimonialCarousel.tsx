'use client';

import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/types/content';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Props {
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ testimonials }: Props) {
  if (!testimonials.length) return null;

  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      slidesPerView={1}
      spaceBetween={24}
      loop={true}
      speed={700}
      autoplay={{
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        640: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        1200: {
          slidesPerView: 3,
        },
      }}
      className="testimonial-swiper pb-14"
    >      {testimonials.map((testimonials, index) => (
        <SwiperSlide key={`${testimonials.authorName}-${index}`}>
          <figure className="flex h-full flex-col rounded-sm border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-all duration-300 hover:border-[#C9A14A]/30 hover:bg-white/[0.06]">

            {/* Quote Icon */}
            <Quote
              size={28}
              className="mb-5 text-[#C9A14A]/70"
              strokeWidth={2}
            />

            {/* Quote */}
            <blockquote className="mb-6 flex-1 text-base leading-relaxed text-white/90">
              &ldquo;{testimonials.quote}&rdquo;
            </blockquote>

            {/* Stars */}
            <div className="mb-4 flex gap-1">
              {Array.from({ length: testimonials.rating }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-[#C9A14A] text-[#C9A14A]"
                  strokeWidth={1}
                />
              ))}
            </div>

            {/* Author */}
            <figcaption className="mt-auto">
              <div className="font-medium text-white">
                {testimonials.authorName}
              </div>

              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/55">
                {testimonials.authorLocation}
              </div>
            </figcaption>

          </figure>
        </SwiperSlide>
      ))}
          </Swiper>
  );
}