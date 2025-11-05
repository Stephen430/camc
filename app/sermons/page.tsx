import { FaPlay, FaDownload } from "react-icons/fa";

export default function Sermons() {
  const sermons = [
    {
      id: 1,
      title: "Faith in Action",
      speaker: "Pastor John Smith",
      date: "November 3, 2025",
      series: "Living Faith",
      description: "Discover how to put your faith into practice and make a difference.",
    },
    {
      id: 2,
      title: "The Power of Prayer",
      speaker: "Pastor John Smith",
      date: "October 27, 2025",
      series: "Living Faith",
      description: "Understanding the transformative power of consistent prayer.",
    },
    {
      id: 3,
      title: "Love Your Neighbor",
      speaker: "Sarah Johnson",
      date: "October 20, 2025",
      series: "Called to Love",
      description: "Practical ways to show Christ's love to those around us.",
    },
    {
      id: 4,
      title: "Finding Hope",
      speaker: "Pastor John Smith",
      date: "October 13, 2025",
      series: "Called to Love",
      description: "Discovering hope and peace in the midst of life's challenges.",
    },
    {
      id: 5,
      title: "Walking in Truth",
      speaker: "Michael Chen",
      date: "October 6, 2025",
      series: "Foundations",
      description: "Building your life on the solid foundation of God's Word.",
    },
    {
      id: 6,
      title: "Grace and Mercy",
      speaker: "Pastor John Smith",
      date: "September 29, 2025",
      series: "Foundations",
      description: "Understanding the amazing grace and mercy of God.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Sermons</h1>
          <p className="text-xl">Listen to our latest messages and grow in your faith</p>
        </div>
      </section>

      {/* Sermons List */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-6">
            {sermons.map((sermon) => (
              <div key={sermon.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1 mb-4 md:mb-0">
                    <div className="text-sm text-primary-600 font-semibold mb-2">
                      {sermon.series}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{sermon.title}</h3>
                    <p className="text-gray-600 mb-2">{sermon.speaker} • {sermon.date}</p>
                    <p className="text-gray-700">{sermon.description}</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition">
                      <FaPlay />
                      <span>Watch</span>
                    </button>
                    <button className="flex items-center gap-2 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition">
                      <FaDownload />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sermon Series */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Current Series</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-primary-500 to-primary-700"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Living Faith</h3>
                <p className="text-gray-700 mb-4">
                  A 6-week series exploring what it means to live out your faith in everyday life.
                </p>
                <p className="text-sm text-gray-600">6 Messages</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-blue-700"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Called to Love</h3>
                <p className="text-gray-700 mb-4">
                  Discovering how to love God and others in practical, meaningful ways.
                </p>
                <p className="text-sm text-gray-600">4 Messages</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-purple-500 to-purple-700"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Foundations</h3>
                <p className="text-gray-700 mb-4">
                  Building your life on the unchanging truths of Scripture.
                </p>
                <p className="text-sm text-gray-600">8 Messages</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
