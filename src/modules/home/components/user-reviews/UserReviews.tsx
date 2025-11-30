"use client"

import React from "react"
import { StarIcon } from "@heroicons/react/24/solid"
import { getSafeImageSrc } from "@lib/util/image"

const UserReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah M.",
      rating: 5,
      comment: "Amazing quality vapes! The flavors are incredible and the battery life is outstanding. Highly recommend!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Mike R.",
      rating: 5,
      comment: "Best vape shop I've found online. Fast shipping and excellent customer service. Will definitely order again!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emma L.",
      rating: 5,
      comment: "Premium products at great prices. The variety of flavors is impressive and everything arrives in perfect condition.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "David K.",
      rating: 5,
      comment: "Outstanding experience! The website is easy to navigate and the product descriptions are accurate. Love it!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-background to-background-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their vaping needs
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-background-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-border/50"
            >
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground mb-4 line-clamp-4">
                "{review.comment}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center">
                <img
                  src={getSafeImageSrc(review.avatar)}
                  alt={review.name}
                  className="w-10 h-10 rounded-full mr-3 object-cover"
                />
                <div>
                  <p className="font-semibold text-primary">{review.name}</p>
                  <p className="text-sm text-muted-foreground">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our community of satisfied customers and discover why we're the preferred choice for premium vaping products.
            </p>
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UserReviews
