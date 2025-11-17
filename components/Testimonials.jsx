import React from 'react'

const Testimonials = () => {
  return (
        <section className="max-w-7xl w-full mt-16 mb-16">
      <h2 className="text-white text-3xl font-bold mb-6 tracking-wide">What Our Customers Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white rounded-xl p-6 shadow-lg">
            <p className="text-gray-600 italic mb-4">"I love the quality and style! SHREX Fashion never disappoints."</p>
            <h3 className="text-gray-800 font-semibold">Customer {item}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
