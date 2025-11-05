import Link from "next/link";
import { FaChurch, FaCalendarAlt, FaHandsHelping } from "react-icons/fa";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Christ Apostolic Mission Church (C.A.M.C)
          </h1>
          <p className="text-5xl md:text-3xl mb-8 max-w-3xl mx-auto font-bold">
            OKE-IGBALA
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/about"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Learn More
            </Link>
            <Link
              href="/contact"
              className="bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-900 transition border-2 border-white"
            >
              Visit Us
            </Link>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-600">Join Us This Sunday</h2>
            <p className="text-xl text-gray-600">We&apos;d love to see you!</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-bold mb-2 text-gray-600">Sunday Worship</h3>
              <p className="text-gray-600">9:00 AM & 11:00 AM</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-bold mb-2 text-gray-600">Bible Study</h3>
              <p className="text-gray-600">Wednesday 7:00 PM</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-bold mb-2  text-gray-600">Youth Group</h3>
              <p className="text-gray-600">Friday 6:30 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Welcome Home
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover what makes our church family special
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex justify-center mb-6">
                <div className="bg-primary-600 p-5 rounded-full">
                  <FaChurch className="text-5xl text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">Our Mission</h3>
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                Spreading the love of Christ through worship, fellowship, and service to our community.
              </p>
              <div className="text-center">
                <Link 
                  href="/about" 
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition group"
                >
                  Learn More 
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex justify-center mb-6">
                <div className="bg-blue-600 p-5 rounded-full">
                  <FaCalendarAlt className="text-5xl text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">Upcoming Events</h3>
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                Join us for special services, community outreach, and fellowship events throughout the year.
              </p>
              <div className="text-center">
                <Link 
                  href="/events" 
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition group"
                >
                  View Calendar 
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex justify-center mb-6">
                <div className="bg-green-600 p-5 rounded-full">
                  <FaHandsHelping className="text-5xl text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">Get Involved</h3>
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                Discover opportunities to serve, connect with others, and grow in your faith journey.
              </p>
              <div className="text-center">
                <Link 
                  href="/ministries" 
                  className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition group"
                >
                  Explore Ministries 
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Sermon */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-gray-600">Latest Message</h2>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-3 text-gray-600">Faith in Action</h3>
              <p className="text-gray-600 mb-6">Pastor John Smith • November 3, 2025</p>
              <p className="text-gray-700 mb-6">
                Discover how to put your faith into practice and make a difference in your daily life.
              </p>
              <Link
                href="/sermons"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition inline-block"
              >
                Watch Sermon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
