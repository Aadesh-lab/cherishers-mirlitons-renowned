import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, TrendingUp, Users, ArrowRight, Filter, Search } from 'lucide-react';

const WorkoutSection = ({ workouts }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const defaultWorkouts = [
    {
      id: 1,
      title: "HIIT Blast",
      duration: "30 min",
      difficulty: "High",
      category: "cardio",
      image: "/api/placeholder/400/300",
      description: "High-intensity interval training for maximum calorie burn and cardiovascular improvement",
      participants: 245,
      calories: 350
    },
    {
      id: 2,
      title: "Strength Builder",
      duration: "45 min",
      difficulty: "Medium",
      category: "strength",
      image: "/api/placeholder/400/300",
      description: "Build muscle and increase overall strength with progressive resistance training",
      participants: 189,
      calories: 280
    },
    {
      id: 3,
      title: "Yoga Flow",
      duration: "60 min",
      difficulty: "Low",
      category: "flexibility",
      image: "/api/placeholder/400/300",
      description: "Improve flexibility, balance, and find inner peace through mindful movement",
      participants: 312,
      calories: 180
    },
    {
      id: 4,
      title: "CrossFit WOD",
      duration: "40 min",
      difficulty: "High",
      category: "strength",
      image: "/api/placeholder/400/300",
      description: "Varied functional movements performed at high intensity for total fitness",
      participants: 156,
      calories: 420
    },
    {
      id: 5,
      title: "Cardio Dance",
      duration: "35 min",
      difficulty: "Medium",
      category: "cardio",
      image: "/api/placeholder/400/300",
      description: "Fun, energetic dance moves that get your heart pumping and body moving",
      participants: 298,
      calories: 320
    },
    {
      id: 6,
      title: "Pilates Core",
      duration: "50 min",
      difficulty: "Medium",
      category: "flexibility",
      image: "/api/placeholder/400/300",
      description: "Strengthen your core and improve posture with controlled movements",
      participants: 203,
      calories: 220
    }
  ];

  const workoutData = workouts || defaultWorkouts;

  const filterCategories = [
    { id: 'all', name: 'All Workouts', count: workoutData.length },
    { id: 'cardio', name: 'Cardio', count: workoutData.filter(w => w.category === 'cardio').length },
    { id: 'strength', name: 'Strength', count: workoutData.filter(w => w.category === 'strength').length },
    { id: 'flexibility', name: 'Flexibility', count: workoutData.filter(w => w.category === 'flexibility').length }
  ];

  const filteredWorkouts = workoutData.filter(workout => {
    const matchesFilter = activeFilter === 'all' || workout.category === activeFilter;
    const matchesSearch = workout.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workout.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Popular Workouts
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose from our extensive library of workouts designed by fitness experts to help you achieve your goals, whether you're looking to build strength, improve cardio, or increase flexibility.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search workouts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Filter Toggle for Mobile */}
            <div className="flex items-center space-x-2 md:hidden">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="text-gray-700">Filter by category</span>
            </div>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {filterCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Workouts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredWorkouts.map((workout, index) => (
            <div
              key={workout.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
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
                    {workout.difficulty} Intensity
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{workout.duration}</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {workout.calories} cal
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
                      <span>{workout.participants}</span>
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
                  className="group/btn inline-flex items-center space-x-2 w-full justify-center bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-105"
                >
                  <span>Start Workout</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredWorkouts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No workouts found matching your criteria.</p>
            <button
              onClick={() => {
                setActiveFilter('all');
                setSearchTerm('');
              }}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/workouts"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <span>View All Workouts</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSection;