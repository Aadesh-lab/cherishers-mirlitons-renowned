import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import WorkoutSection from '../components/WorkoutSection';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        
        // TODO: Uncomment when backend is ready
        // const response = await axios.get('/api/home');
        // setHomeData(response.data);
        
        // Mock data for development
        const mockData = {
          hero: {
            title: "Transform Your Body, Elevate Your Mind",
            subtitle: "Join the ultimate fitness revolution with personalized workouts, expert trainers, and a community that supports your journey to greatness.",
            ctaText: "Start Your Journey",
            backgroundImage: "/api/placeholder/1920/1080"
          },
          features: [
            {
              id: 1,
              title: "Personal Training",
              description: "One-on-one sessions with certified trainers tailored to your goals",
              icon: "user"
            },
            {
              id: 2,
              title: "Group Classes",
              description: "High-energy group workouts that motivate and inspire",
              icon: "users"
            },
            {
              id: 3,
              title: "Nutrition Guidance",
              description: "Expert nutritional advice to fuel your fitness journey",
              icon: "apple"
            },
            {
              id: 4,
              title: "24/7 Access",
              description: "Work out whenever it fits your schedule with round-the-clock access",
              icon: "clock"
            }
          ],
          workouts: [
            {
              id: 1,
              title: "HIIT Blast",
              duration: "30 min",
              difficulty: "High",
              image: "/api/placeholder/400/300",
              description: "High-intensity interval training for maximum calorie burn"
            },
            {
              id: 2,
              title: "Strength Builder",
              duration: "45 min",
              difficulty: "Medium",
              image: "/api/placeholder/400/300",
              description: "Build muscle and increase overall strength"
            },
            {
              id: 3,
              title: "Yoga Flow",
              duration: "60 min",
              difficulty: "Low",
              image: "/api/placeholder/400/300",
              description: "Improve flexibility and find inner peace"
            }
          ],
          pricing: [
            {
              id: 1,
              name: "Starter",
              price: 29,
              period: "month",
              features: [
                "Access to gym equipment",
                "Basic workout plans",
                "Locker room access"
              ],
              popular: false
            },
            {
              id: 2,
              name: "Pro",
              price: 59,
              period: "month",
              features: [
                "Everything in Starter",
                "Group classes included",
                "Personal trainer consultations",
                "Nutrition guidance"
              ],
              popular: true
            },
            {
              id: 3,
              name: "Elite",
              price: 99,
              period: "month",
              features: [
                "Everything in Pro",
                "Unlimited personal training",
                "24/7 gym access",
                "Premium amenities"
              ],
              popular: false
            }
          ],
          testimonials: [
            {
              id: 1,
              name: "Sarah Johnson",
              rating: 5,
              comment: "This gym changed my life! Amazing trainers and fantastic facilities.",
              image: "/api/placeholder/100/100"
            },
            {
              id: 2,
              name: "Mike Chen",
              rating: 5,
              comment: "Best fitness investment I've ever made. Highly recommend!",
              image: "/api/placeholder/100/100"
            },
            {
              id: 3,
              name: "Emily Davis",
              rating: 5,
              comment: "The community here is incredible. So supportive and motivating!",
              image: "/api/placeholder/100/100"
            }
          ]
        };
        
        // Simulate API delay
        setTimeout(() => {
          setHomeData(mockData);
          setLoading(false);
        }, 1000);
        
      } catch (err) {
        setError('Failed to load home data');
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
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
      <Navbar />
      <Hero data={homeData?.hero} />
      <Features features={homeData?.features} />
      <WorkoutSection workouts={homeData?.workouts} />
      <Pricing plans={homeData?.pricing} />
      <Testimonials testimonials={homeData?.testimonials} />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Home;