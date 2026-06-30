import React from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Tech Enthusiast",
    message:
      "Amazing products and super fast delivery. The quality exceeded my expectations!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "David Smith",
    role: "Software Developer",
    message:
      "Great customer service and excellent tech gadgets. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Designer",
    message:
      "Beautiful designs and top-notch performance. I love shopping here!",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section  id="testimonials" className="bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-3xl font-bold mb-4">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 mb-10">
          Real feedback from our happy customers
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <div className="flex flex-col items-center text-center">
                
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full mb-4"
                />

                <p className="text-gray-700 text-sm mb-4">
                  “{item.message}”
                </p>

                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-xs text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;