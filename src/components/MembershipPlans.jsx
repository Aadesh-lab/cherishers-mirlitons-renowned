import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Crown, Star, ArrowRight } from 'lucide-react';

const MembershipPlans = ({ plans }) => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  // Default data if props not provided
  const defaultPlans = [
    {
      id: 1,
      name: "Basic",
      price: 29.99,
      yearlyPrice: 299.99,
      period: "month",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Basic workout plans",
        "Mobile app access"
      ],
      popular: false,
      color: "gray"
    },
    {
      id: 2,
      name: "Premium",
      price: 49.99,
      yearlyPrice: 499.99,
      period: "month",
      features: [
        "Everything in Basic",
        "Personal trainer sessions (2/month)",
        "Nutrition consultation",
        "Group classes access",
        "Priority booking"
      ],
      popular: true,
      color: "blue"
    },
    {
      id: 3,
      name: "Elite",
      price: 79.99,
      yearlyPrice: 799.99,
      period: "month",
      features: [
        "Everything in Premium",
        "24/7 gym access",
        "Unlimited guest passes",
        "Massage therapy (1/month)",
        "Personal locker",
        "VIP parking"
      ],
      popular: false,
      color: "purple"
    }
  ];

  const membershipData = plans || defaultPlans;

  const getCardStyles = (plan) => {
    if (plan.popular) {
      return {
        container: "border-2 border-blue-500 shadow-xl transform scale-105 bg-gradient-to-br from-blue-50 to-white",
        header: "bg-gradient-to-r from-blue-600 to-blue-700",
        button: "bg-blue-600 hover:bg-blue-700 text-white"
      };
    }
    return {
      container: "border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white",
      header: "bg-gray-50",
      button: "bg-gray-900 hover:bg-gray-800 text-white"
    };
  };

  const getPrice = (plan) => {
    if (billingPeriod === 'yearly') {
      return {
        price: plan.yearlyPrice || plan.price * 10,
        period: 'year',
        savings: Math.round((plan.price * 12 - (plan.yearlyPrice || plan.price * 10)) * 100) / 100
      };
    }
    return {
      price: plan.price,
      period: 'month',
      savings: 0
    };
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Membership Plan
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Select the perfect plan to kickstart your fitness journey. All plans include access to our world-class facilities.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-md">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                billingPeriod === 'yearly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {membershipData.map((plan) => {
            const styles = getCardStyles(plan);
            const pricing = getPrice(plan);
            
            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl overflow-hidden ${styles.container}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1 shadow-lg">
                      <Crown className="h-4 w-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Header */}
                <div className={`px-6 py-8 text-center ${styles.header}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-4xl font-bold text-gray-900">
                      ${pricing.price}
                    </span>
                    <span className="text-gray-600 ml-2">/{pricing.period}</span>
                  </div>
                  {pricing.savings > 0 && (
                    <div className="text-green-600 text-sm font-semibold">
                      Save ${pricing.savings} per year
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="px-6 py-8">
                  <ul className="space-y-4">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <Check className="h-5 w-5 text-green-500" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="px-6 pb-8">
                  <Link
                    to={`/signup?plan=${plan.id}`}
                    className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${styles.button}`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Commitment</h3>
                <p className="text-gray-600">Cancel anytime with 30-day notice</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Money Back Guarantee</h3>
                <p className="text-gray-600">30-day satisfaction guarantee</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Premium Support</h3>
                <p className="text-gray-600">24/7 customer support available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Need help choosing the right plan?</p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-300"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MembershipPlans;