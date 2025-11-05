import { FaCalendarAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Sunday Worship Service",
      date: "Every Sunday",
      time: "9:00 AM & 11:00 AM",
      location: "Main Sanctuary",
      description: "Join us for inspiring worship, biblical teaching, and fellowship.",
      recurring: true,
    },
    {
      id: 2,
      title: "Community Thanksgiving Dinner",
      date: "November 23, 2025",
      time: "5:00 PM - 8:00 PM",
      location: "Fellowship Hall",
      description: "A free community dinner celebrating gratitude and togetherness.",
      recurring: false,
    },
    {
      id: 3,
      title: "Youth Winter Retreat",
      date: "December 15-17, 2025",
      time: "All Weekend",
      location: "Mountain View Camp",
      description: "Three days of fun, worship, and spiritual growth for teens.",
      recurring: false,
    },
    {
      id: 4,
      title: "Christmas Eve Candlelight Service",
      date: "December 24, 2025",
      time: "7:00 PM",
      location: "Main Sanctuary",
      description: "A beautiful service celebrating the birth of Jesus Christ.",
      recurring: false,
    },
    {
      id: 5,
      title: "Wednesday Bible Study",
      date: "Every Wednesday",
      time: "7:00 PM",
      location: "Room 201",
      description: "Dive deeper into God's Word with fellow believers.",
      recurring: true,
    },
    {
      id: 6,
      title: "Women's Breakfast",
      date: "November 18, 2025",
      time: "9:00 AM",
      location: "Fellowship Hall",
      description: "Monthly gathering for fellowship, encouragement, and prayer.",
      recurring: false,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Events</h1>
          <p className="text-xl">Join us for upcoming activities and special services</p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Upcoming Events</h2>
          <div className="space-y-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="md:w-1/4">
                    <div className="bg-primary-100 rounded-lg p-4 text-center">
                      <FaCalendarAlt className="text-3xl text-primary-600 mx-auto mb-2" />
                      <p className="font-bold text-gray-800">{event.date}</p>
                      {event.recurring && (
                        <span className="inline-block mt-2 bg-primary-600 text-white text-xs px-2 py-1 rounded">
                          Recurring
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 mb-3 text-gray-600">
                      <div className="flex items-center gap-2">
                        <FaClock className="text-primary-600" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-primary-600" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">{event.description}</p>
                    <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-xl text-gray-700 mb-8">
            Never miss an event! Subscribe to our calendar to stay up-to-date with all
            church activities and special services.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition font-semibold">
              Subscribe to Calendar
            </button>
            <button className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-lg hover:bg-primary-50 transition font-semibold">
              Download iCal
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
