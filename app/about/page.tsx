import { FaHistory, FaHeart, FaBullseye } from "react-icons/fa";

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl">Discover our story, mission, and values</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center mb-8">
            <FaHistory className="text-4xl text-primary-600 mr-4" />
            <h2 className="text-4xl font-bold">Our Story</h2>
          </div>
          <p className="text-lg text-gray-700 mb-4">
            Grace Community Church was founded in 1985 with a vision to create a welcoming
            space where people could encounter God, build meaningful relationships, and
            discover their purpose.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            Over the past decades, we&apos;ve grown from a small group meeting in a living room
            to a vibrant community of believers committed to making a difference in our city
            and beyond.
          </p>
          <p className="text-lg text-gray-700">
            Today, we continue to be guided by our core values of faith, love, and service
            as we seek to share the hope of Christ with everyone we meet.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-6">
                <FaBullseye className="text-4xl text-primary-600 mr-4" />
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-700">
                To know Christ and make Him known through authentic worship, biblical
                teaching, genuine fellowship, and compassionate service to our community
                and the world.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-6">
                <FaHeart className="text-4xl text-primary-600 mr-4" />
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-700">
                To be a Christ-centered community where everyone is welcomed, equipped,
                and empowered to live out their faith and transform lives through the
                love of Jesus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Biblical Truth</h3>
              <p className="text-gray-700">
                We believe in the authority and relevance of God&apos;s Word for all aspects of life.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Authentic Community</h3>
              <p className="text-gray-700">
                We cultivate genuine relationships where people can be real and grow together.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Compassionate Service</h3>
              <p className="text-gray-700">
                We serve others with the love and compassion of Christ, both locally and globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden text-center p-6">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold mb-1">Pastor John Smith</h3>
              <p className="text-primary-600 mb-3">Senior Pastor</p>
              <p className="text-gray-600 text-sm">
                Leading our community with wisdom and compassion since 2010.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden text-center p-6">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold mb-1">Sarah Johnson</h3>
              <p className="text-primary-600 mb-3">Worship Director</p>
              <p className="text-gray-600 text-sm">
                Passionate about creating meaningful worship experiences.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden text-center p-6">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold mb-1">Michael Chen</h3>
              <p className="text-primary-600 mb-3">Youth Pastor</p>
              <p className="text-gray-600 text-sm">
                Empowering the next generation to live boldly for Christ.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
