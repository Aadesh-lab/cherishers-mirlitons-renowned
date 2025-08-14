import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, Play } from 'lucide-react';

const Testimonials = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const defaultTestimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "This gym changed my life! Amazing trainers and fantastic facilities. I've lost 30 pounds and gained so much confidence. The community here is incredible and so supportive.",
      image: "/api/placeholder/100/100",
      location: "New York, NY",
      achievement: "Lost 30 lbs in 6 months",
      beforeImage: "/api/placeholder/150/200",
      afterImage: "/api/placeholder/150/200",
      videoUrl: "/api/placeholder/video"
    },
    {
      id: 2,
      name: "Mike Chen",
      rating: 5,
      comment: "Best fitness investment I've ever made. Highly recommend! The personal trainers are knowledgeable and the equipment is top-notch. I've never been stronger.",
      image: "/api/placeholder/100/100",
      location: "Los Angeles, CA",
      achievement: "Gained 15 lbs muscle",
      beforeImage: "/api/placeholder/150/200",
      afterImage: "/api/placeholder/150/200",
      videoUrl: "/api/placeholder/video"
    },
    {
      id: 3,
      name: "Emily Davis",
      rating: 5,
      comment: "The community here is incredible. So supportive and motivating! I love the variety of classes and the flexible scheduling. It fits perfectly into my busy lifestyle.",
      image: "/api/placeholder/100/100",
      location: "Chicago, IL",
      achievement: "Completed first marathon",
      beforeImage: "/api/placeholder/150/200",
      afterImage: "/api/placeholder/150/200",
      videoUrl: "/api/placeholder/video"
    },
    {
      id: 4,
      name: "David Rodriguez",
      rating: 5,
      comment: "Outstanding personal trainers and great atmosphere. I've achieved goals I never thought possible. The nutrition guidance has been a game-changer for me.",
      image: "/api/placeholder/100/100",
      location: "Miami, FL",
      achievement: "Increased strength by 40%",
      beforeImage: "/api/placeholder/150/200",
      afterImage: "/api/placeholder/150/200",
      videoUrl: "/api/placeholder/video"
    },
    {
      id: 5,
      name: "Jessica Thompson",
      rating: 5,
      comment: "Love the 24/7 access and modern equipment. Perfect for my schedule! The HIIT classes are my favorite and the results speak for themselves.",
      image: "/api/placeholder/100/100",
      location: "Seattle, WA",
      achievement: "Lost 25 lbs in 4 months",
      beforeImage: "/api/placeholder/150/200",
      afterImage: "/api/placeholder/150/200",
      videoUrl: "/api/placeholder/video"
    }
  ];

  const testimonialData = testimonials || defaultTestimonials;

  // Auto-slide functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonialData.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, testimonialData.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? testimonialData.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentIndex === testimonialData.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900 text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-purple-400 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Success Stories from Our Members
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Real transformations, real people, real results. See how FitZone has helped thousands of members achieve their fitness goals and transform their lives.
          </p>
        </div>

        {/* Main Testimonial Slider */}
        <div className="relative mb-16">
          <div className="overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonialData.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 mx-4 border border-white/20">
                    <div className="max-w-5xl mx-auto">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                        {/* Member Info */}
                        <div className="text-center lg:text-left">
                          <div className="relative inline-block mb-6">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-24 h-24 rounded-full object-cover border-4 border-white/30 mx-auto lg:mx-0"
                            />
                            <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-2">
                              <Play className="h-4 w-4 text-white" />
                            </div>
                          </div>
                          <h4 className="text-2xl font-bold mb-2">{testimonial.name}</h4>
                          <p className="text-blue-300 mb-2">{testimonial.location}</p>
                          <p className="text-yellow-400 font-semibold">{testimonial.achievement}</p>
                          
                          {/* Rating */}
                          <div className="flex justify-center lg:justify-start mt-4">
                            <div className="flex space-x-1">
                              {renderStars(testimonial.rating)}
                            </div>
                          </div>
                        </div>

                        {/* Testimonial Content */}
                        <div className="lg:col-span-2">
                          <Quote className="h-12 w-12 text-blue-400 mb-6 mx-auto lg:mx-0" />
                          <blockquote className="text-xl md:text-2xl font-light leading-relaxed mb-6">
                            "{testimonial.comment}"
                          </blockquote>
                          
                          {/* Before/After Preview */}
                          <div className="flex justify-center lg:justify-start space-x-4">
                            <div className="text-center">
                              <img
                                src={testimonial.beforeImage}
                                alt="Before"
                                className="w-20 h-24 object-cover rounded-lg border-2 border-white/20"
                              />
                              <span className="text-xs text-gray-300 mt-2 block">Before</span>
                            </div>
                            <div className="text-center">
                              <img
                                src={testimonial.afterImage}
                                alt="After"
                                className="w-20 h-24 object-cover rounded-lg border-2 border-blue-400"
                              />
                              <span className="text-xs text-blue-300 mt-2 block">After</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-4 transition-all duration-300 group"
          >
            <ChevronLeft className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-4 transition-all duration-300 group"
          >
            <ChevronRight className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mb-16 space-x-3">
          {testimonialData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-blue-400 scale-125'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">98%</div>
            <div className="text-gray-300">Member Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">15K+</div>
            <div className="text-gray-300">Success Stories</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">4.9★</div>
            <div className="text-gray-300">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-gray-300">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;