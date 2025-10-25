// src/components/HeroSlider.jsx

import React from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper modules
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade'; // Import fade effect styles
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HeroSlider = () => {
    return (
        <div className="w-full rounded-lg overflow-hidden">
            <Swiper
                // Install required modules
                modules={[EffectFade, Navigation, Pagination, Autoplay]}

                // Swiper options
                effect="fade"           // Use the fade effect
                navigation              // Show navigation buttons (arrows)
                pagination={{ clickable: true }} // Show pagination dots
                loop={true}             // Loop the slides
                autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                }}
                className="mySwiper" // A custom class for styling
            >
                {/* Slide 1 */}
                <SwiperSlide>
                    {/* DaisyUI Hero Component */}
                    <div
                        className="hero min-h-[450px]"
                        style={{ backgroundImage: 'url(https://i.ibb.co.com/gbk96vKh/Pet-Business-Customer-Service-IBPSA.jpg)' }} // Replace with your image
                    >
                        <div className="hero-overlay bg-black bg-opacity-50"></div>
                        <div className="hero-content text-center text-neutral-content">
                            <div className="max-w-md">
                                <h1 className="mb-5 text-5xl font-bold">Stay Cozy!</h1>
                                <p className="mb-5">Discover our new winter collection of warm pet sweaters and coats.</p>
                                <button className="btn btn-primary">Shop Now</button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    {/* DaisyUI Hero Component */}
                    <div
                        className="hero min-h-[450px]"
                        style={{ backgroundImage: 'url(https://i.ibb.co.com/67RxHK3F/dog-4.png)' }} // Replace with your image
                    >
                        <div className="hero-overlay bg-black bg-opacity-50"></div>
                        <div className="hero-content text-center text-neutral-content">
                            <div className="max-w-md">
                                <h1 className="mb-5 text-5xl font-bold">Warm Paws, Happy Pet</h1>
                                <p className="mb-5">Find the best paw protection and winter grooming services.</p>
                                <button className="btn btn-secondary">Learn More</button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    {/* DaisyUI Hero Component */}
                    <div
                        className="hero min-h-[450px]"
                        style={{ backgroundImage: 'url(https://i.ibb.co.com/v6BRPCgZ/services-0012-shutterstock-1040117224-9bdbfa5894.png)' }} // Replace with your image
                    >
                        <div className="hero-overlay bg-black bg-opacity-50"></div>
                        <div className="hero-content text-center text-neutral-content">
                            <div className="max-w-md">
                                <h1 className="mb-5 text-5xl font-bold">Winter Safety Tips</h1>
                                <p className="mb-5">Keep your best friend safe and warm all season long.</p>
                                <button className="btn btn-accent">Read Tips</button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default HeroSlider;