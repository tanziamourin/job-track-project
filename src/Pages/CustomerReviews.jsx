import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const reviews = [
  {
    name: "Alice Johnson",
    title: "Frontend Developer",
    comment: "JobTrack helped me land my dream job in just a week!",
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Michael Lee",
    title: "UI/UX Designer",
    comment: "Super easy to use and great opportunities!",
    image: "https://i.pravatar.cc/100?img=2",
  },
  {
    name: "Sophia Smith",
    title: "Project Manager",
    comment: "The best platform for serious job seekers.",
    image: "https://i.pravatar.cc/100?img=3",
  },
];

const CustomerReviews = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <section className="py-16 px-4 ">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16">
        Success Stories
      </h2>
      <div className="max-w-3xl mx-auto">
        <Slider {...settings}>
          {reviews.map((review, index) => (
            <div key={index} className="px-6">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
                <h4 className="font-bold text-lg">{review.name}</h4>
                <span className="text-sm text-gray-500">{review.title}</span>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default CustomerReviews;
