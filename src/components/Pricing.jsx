import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Crown, Star, ArrowRight, X } from 'lucide-react';

const Pricing = ({ plans }) => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [showComparison, setShowComparison] = useState(false);

  const defaultPlans = [
    {
      id: 1,
      name: "Starter",
      price: 29,
      yearlyPrice: 290,
      period: "month",
      features: [
        "Access to gym equipment",
        "Basic workout plans",
        "Locker room access",
        "Mobile app access",
        "Community forum access"
      ],
      notIncluded: [
        "Personal training sessions",
        "Nutrition consultation",
        "Group classes"
      ],
      popular: false,
      color: "gray",
      description: "Perfect for beginners starting their fitness journey"
    },
    {
      id: 2,
      name: "Pro",
      price: 59,
      yearlyPrice: 590,
      period: "month",
      features: [
        "Everything in Starter",
        "Group classes included",
        "Personal trainer consultations (2/month)",
        "Nutrition guidance",
        "Priority equipment access",
        "Guest passes (2/month)",
        "Progress tracking tools"
      ],
      notIncluded: [
        "24/7 gym access",
        "Unlimited personal training"
      ],
      popular: true,
      color: "blue",
      description: "Most popular choice for serious fitness enthusiasts"
    },
    {
      id: 3,
      name: "Elite",
      price: 99,
      yearlyPrice: 990,
      period: "month",
      features: [
        "Everything in Pro",
        "24/7 gym access",
        "Unlimited personal training",
        "Premium amenities",
        "Massage therapy (1/month)",
        "Nutrition meal plans",
        "VIP parking",
        "Unlimited guest passes"
      ],
      notIncluded: [],
      popular: false,
      color: "purple",
      description: "Ultimate fitness experience with all premium benefits"
    }
  ];

  const pricingData = plans || defaultPlans;

  const getCardStyles = (plan) => {
    if (plan.popular) {
      return {
        container: "border-2 border-blue-500 shadow-2xl transform scale-105 bg-gradient-to-br from-blue-50 to-white relative",
        header: "bg-gradient-to-r from-blue-600 to-blue-700",
        button: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg",
        badge: "bg-blue-600"
      };
    }
    return {
      container: "border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white",
      header: "bg-gray-50",
      button: "bg-gray-900 hover:bg-gray-800 text-white",
      badge: "bg-gray-600"
    };
  };

  const getPrice = (plan) => {
    if (billingPeriod === 'yearly') {
      const yearlyPrice = plan.yearlyPrice || plan.price * 10;
      return {
        price: yearlyPrice,
        period: 'year',
        monthlyEquivalent: Math.round(yearlyPrice / 12),
        savings: Math.round((plan.price * 12 - yearlyPrice) * 100) / 100
      };
    }
    return {
      price: plan.price,
      period: 'month',
      monthlyEquivalent: plan.price,
      savings: 0
    };
  };

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Choose Your Fitness Plan
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
            Select the perfect plan to achieve your fitness goals. All plans include access to our world-class facilities and expert support.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-800 rounded-full p-1 shadow-lg">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 relative ${
                billingPeriod === 'yearly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-300 hover:text-white'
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {pricingData.map((plan, index) => {
            const styles = getCardStyles(plan);
            const pricing = getPrice(plan);
            
            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl overflow-hidden ${styles.container}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className={`${styles.badge} text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1 shadow-lg`}>
                      <Crown className="h-4 w-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Header */}
                <div className={`px-8 py-8 text-center ${styles.header}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-5xl font-bold text-gray-900">
                        ${pricing.price}
                      </span>
                      <span className="text-gray-600 ml-2">/{pricing.period}</span>
                    </div>
                    
                    {billingPeriod === 'yearly' && (
                      <div className="text-sm text-gray-600">
                        ${pricing.monthlyEquivalent}/month when billed annually
                      </div>
                    )}
                    
                    {pricing.savings > 0 && (
                      <div className="text-green-600 text-sm font-semibold mt-2">
                        Save ${pricing.savings} per year!
                      </div>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="px-8 py-6 flex-1">
                  <ul className="space-y-4 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <Check className="h-5 w-5 text-green-500 mt-0.5" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                    
                    {plan.notIncluded && plan.notIncluded.map((feature, featureIndex) => (
                      <li key={`not-${featureIndex}`} className="flex items-start space-x-3 opacity-50">
                        <div className="flex-shrink-0">
                          <X className="h-5 w-5 text-gray-400 mt-0.5" />
                        </div>
                        <span className="text-gray-500">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="px-8 pb-8">
                  <Link
                    to={`/signup?plan=${plan.id}&billing=${billingPeriod}`}
                    className={`w-full flex items-center justify-center space-x-2 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${styles.button}`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  
                  <p className="text-center text-gray-500 text-sm mt-4">
                    No commitment • Cancel anytime
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Toggle */}
        <div className="text-center mb-8">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-300"
          >
            {showComparison ? 'Hide' : 'Show'} detailed comparison
          </button>
        </div>

        {/* Additional Benefits */}
        <div className="bg-gray-800 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">All Plans Include</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Money Back Guarantee</h4>
              <p className="text-gray-300">30-day satisfaction guarantee or get your money back</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Expert Support</h4>
              <p className="text-gray-300">24/7 customer support from fitness professionals</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Premium Experience</h4>
              <p className="text-gray-300">Access to exclusive events and member perks</p>
            </div>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Have questions about our pricing?</p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-300"
          >
            <span>Contact our team</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Pricing;