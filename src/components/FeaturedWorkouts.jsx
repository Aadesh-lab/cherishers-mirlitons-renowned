import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, TrendingUp, Users, ArrowRight } from 'lucide-react';

const FeaturedWorkouts = ({ workouts }) => {
  // Default data if props not provided
  const defaultWorkouts = [
    {
      id: 1,
      title: "HIIT Cardio Blast",
      duration: "30 min",
      difficulty: "Intermediate",
      image: "/api/placeholder/300/200",
      description: "High-intensity interval training to boost your metabolism",
      participants: 245
    },
    {
      id: 2,
      title: "Strength Building",
      duration: "45 min",
      difficulty: "Advanced",
      image: "/api/placeholder/300/200",
      description: "Build muscle and increase your overall strength",
      participants: 189
    },
    {
      id: 3,
      title: "Yoga Flow",
      duration: "60 min",
      difficulty: "Beginner",
      image: "/api/placeholder/300/200",
      description: "Improve flexibility and find inner peace",
      participants: 312
    }
  ];

  const workoutData = workouts || defaultWorkouts;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Workouts
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular workouts designed by expert trainers to help you achieve your fitness goals
          </p>
        </div>

        {/* Workouts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {workoutData.map((workout) => (
            <div
              key={workout.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={workout.image}
                  alt={workout.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(workout.difficulty)}`}>
                    {workout.difficulty}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{workout.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {workout.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {workout.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{workout.participants || 0} joined</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4" />
                      <span>Popular</span>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to={`/workouts/${workout.id}`}
                  className="group/btn inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-300"
                >
                  <span>Start Workout</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/workouts"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
          >
            <span>View All Workouts</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Schedule</h3>
            <p className="text-gray-600">Work out on your own time with 24/7 access to our facilities</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Guidance</h3>
            <p className="text-gray-600">Get personalized advice from our certified personal trainers</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
            <p className="text-gray-600">Monitor your fitness journey with our advanced tracking tools</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWorkouts;