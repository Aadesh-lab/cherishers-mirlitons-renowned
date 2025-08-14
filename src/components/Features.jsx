import React from 'react';
import { User, Users, Apple, Clock, Target, Award, Heart, Zap } from 'lucide-react';

const Features = ({ features }) => {
  const defaultFeatures = [
    {
      id: 1,
      title: "Personal Training",
      description: "One-on-one sessions with certified trainers tailored to your specific goals and fitness level",
      icon: "user"
    },
    {
      id: 2,
      title: "Group Classes",
      description: "High-energy group workouts that motivate and inspire you to push beyond your limits",
      icon: "users"
    },
    {
      id: 3,
      title: "Nutrition Guidance",
      description: "Expert nutritional advice and meal planning to fuel your fitness journey effectively",
      icon: "apple"
    },
    {
      id: 4,
      title: "24/7 Access",
      description: "Work out whenever it fits your schedule with round-the-clock facility access",
      icon: "clock"
    },
    {
      id: 5,
      title: "Goal Tracking",
      description: "Advanced analytics to monitor your progress and achieve your fitness milestones",
      icon: "target"
    },
    {
      id: 6,
      title: "Achievement System",
      description: "Earn badges and rewards as you reach new fitness achievements and milestones",
      icon: "award"
    },
    {
      id: 7,
      title: "Health Monitoring",
      description: "Real-time health metrics tracking to ensure safe and effective workouts",
      icon: "heart"
    },
    {
      id: 8,
      title: "HIIT Workouts",
      description: "High-intensity interval training sessions for maximum calorie burn and efficiency",
      icon: "zap"
    }
  ];

  const featuresData = features || defaultFeatures;

  const getIcon = (iconName) => {
    const icons = {
      user: User,
      users: Users,
      apple: Apple,
      clock: Clock,
      target: Target,
      award: Award,
      heart: Heart,
      zap: Zap
    };
    
    const IconComponent = icons[iconName] || User;
    return <IconComponent className="h-8 w-8" />;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose FitZone?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the comprehensive features that make FitZone the ultimate destination for your fitness journey. From personalized training to cutting-edge technology, we have everything you need to succeed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={feature.id}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                {getIcon(feature.icon)}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Life?
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of members who have already started their fitness transformation with FitZone's comprehensive approach to health and wellness.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
              Start Free Trial
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Schedule Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;