import { FaUsers, FaChild, FaMusic, FaPrayingHands, FaHandsHelping, FaBible } from "react-icons/fa";

export default function Ministries() {
  const ministries = [
    {
      id: 1,
      name: "Children's Ministry",
      icon: <FaChild className="text-5xl" />,
      description: "Nurturing young hearts and minds in the love of Jesus through age-appropriate teaching and fun activities.",
      ages: "Birth - 5th Grade",
      schedule: "Sundays 9:00 AM & 11:00 AM",
    },
    {
      id: 2,
      name: "Youth Ministry",
      icon: <FaUsers className="text-5xl" />,
      description: "Empowering teens to live boldly for Christ through worship, small groups, and community service.",
      ages: "6th - 12th Grade",
      schedule: "Fridays 6:30 PM",
    },
    {
      id: 3,
      name: "Worship Ministry",
      icon: <FaMusic className="text-5xl" />,
      description: "Leading our community in authentic worship through music, prayer, and creative arts.",
      ages: "All Ages",
      schedule: "Rehearsals: Thursdays 7:00 PM",
    },
    {
      id: 4,
      name: "Prayer Ministry",
      icon: <FaPrayingHands className="text-5xl" />,
      description: "Interceding for our church, community, and world through dedicated prayer times.",
      ages: "Adults",
      schedule: "Tuesdays 6:00 AM & Thursdays 12:00 PM",
    },
    {
      id: 5,
      name: "Outreach Ministry",
      icon: <FaHandsHelping className="text-5xl" />,
      description: "Serving our local community and beyond through compassionate action and practical help.",
      ages: "All Ages",
      schedule: "Various times throughout the month",
    },
    {
      id: 6,
      name: "Bible Study Groups",
      icon: <FaBible className="text-5xl" />,
      description: "Growing deeper in God's Word through small group discussions and fellowship.",
      ages: "Adults",
      schedule: "Wednesdays 7:00 PM",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Ministries</h1>
          <p className="text-xl">Find your place to connect, grow, and serve</p>
        </div>
      </section>

      {/* Ministries Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Get Involved</h2>
            <p className="text-xl text-gray-700">
              We believe everyone has a place to belong and serve. Explore our ministries
              and discover how you can use your gifts to make a difference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {ministries.map((ministry) => (
              <div key={ministry.id} className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition">
                <div className="text-primary-600 mb-4 flex justify-center">
                  {ministry.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">{ministry.name}</h3>
                <p className="text-gray-700 mb-4 text-center">{ministry.description}</p>
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>For:</strong> {ministry.ages}
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    <strong>When:</strong> {ministry.schedule}
                  </p>
                  <button className="w-full bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Serve?</h2>
          <p className="text-xl text-gray-700 mb-8">
            We&apos;d love to have you join one of our ministry teams! Whether you have
            a few hours a week or a few hours a month, there&apos;s a place for you to serve.
          </p>
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition font-semibold text-lg">
            Volunteer Today
          </button>
        </div>
      </section>
    </div>
  );
}
