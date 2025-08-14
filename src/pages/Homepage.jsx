import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import FeaturedWorkouts from '../components/FeaturedWorkouts';
import MembershipPlans from '../components/MembershipPlans';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const Homepage = () => {
  const [homepageData, setHomepageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomepageData = async () => {
      try {
        setLoading(true);
        
        // TODO: Uncomment when backend is ready
        // const response = await axios.get('/api/homepage');
        // setHomepageData(response.data);
        
        // Mock data for development
        const mockData = {
          hero: {
            title: "Transform Your Body, Transform Your Life",
            subtitle: "Join thousands of members who have achieved their fitness goals with our expert trainers and state-of-the-art equipment.",
            ctaText: "Start Your Journey",
            backgroundImage: "/api/placeholder/1200/600"
          },
          featuredWorkouts: [
            {
              id: 1,
              title: "HIIT Cardio Blast",
              duration: "30 min",
              difficulty: "Intermediate",
              image: "/api/placeholder/300/200",
              description: "High-intensity interval training to boost your metabolism"
            },
            {
              id: 2,
              title: "Strength Building",
              duration: "45 min",
              difficulty: "Advanced",
              image: "/api/placeholder/300/200",
              description: "Build muscle and increase your overall strength"
            },
            {
              id: 3,
              title: "Yoga Flow",
              duration: "60 min",
              difficulty: "Beginner",
              image: "/api/placeholder/300/200",
              description: "Improve flexibility and find inner peace"
            }
          ],
          membershipPlans: [
            {
              id: 1,
              name: "Basic",
              price: 29.99,
              period: "month",
              features: [
                "Access to gym equipment",
                "Locker room access",
                "Basic workout plans"
              ],
              popular: false
            },
            {
              id: 2,
              name: "Premium",
              price: 49.99,
              period: "month",
              features: [
                "Everything in Basic",
                "Personal trainer sessions",
                "Nutrition consultation",
                "Group classes access"
              ],
              popular: true
            },
            {
              id: 3,
              name: "Elite",
              price: 79.99,
              period: "month",
              features: [
                "Everything in Premium",
                "24/7 gym access",
                "Unlimited guest passes",
                "Massage therapy"
              ],
              popular: false
            }
          ],
          testimonials: [
            {
              id: 1,
              name: "Sarah Johnson",
              image: "/api/placeholder/80/80",
              rating: 5,
              comment: "This gym completely changed my life! The trainers are amazing and the community is so supportive.",
              achievement: "Lost 30 lbs in 6 months"
            },
            {
              id: 2,
              name: "Mike Chen",
              image: "/api/placeholder/80/80",
              rating: 5,
              comment: "Best investment I've ever made. The equipment is top-notch and the classes are incredibly motivating.",
              achievement: "Gained 15 lbs muscle"
            },
            {
              id: 3,
              name: "Emily Davis",
              image: "/api/placeholder/80/80",
              rating: 5,
              comment: "I love the variety of workouts available. There's something for everyone here!",
              achievement: "Completed first marathon"
            }
          ]
        };
        
        // Simulate API delay
        setTimeout(() => {
          setHomepageData(mockData);
          setLoading(false);
        }, 1000);
        
      } catch (err) {
        setError('Failed to load homepage data');
        setLoading(false);
      }
    };

    fetchHomepageData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-red-600 text-lg mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroBanner data={homepageData?.hero} />
      <FeaturedWorkouts workouts={homepageData?.featuredWorkouts} />
      <MembershipPlans plans={homepageData?.membershipPlans} />
      <Testimonials testimonials={homepageData?.testimonials} />
      <Footer />
    </div>
  );
};

export default Homepage;