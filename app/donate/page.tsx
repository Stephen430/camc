"use client";

import { useState } from "react";
import { FaHeart, FaCreditCard, FaUniversity } from "react-icons/fa";

export default function Donate() {
  const [amount, setAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState("one-time");

  const predefinedAmounts = ["25", "50", "100", "250", "500"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const donationAmount = amount === "custom" ? customAmount : amount;
    console.log("Donation:", { amount: donationAmount, frequency });
    alert(`Thank you for your ${frequency} donation of $${donationAmount}!`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Give</h1>
          <p className="text-xl">Your generosity helps us serve our community and spread God&apos;s love</p>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <FaHeart className="text-5xl text-primary-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Make a Donation</h2>
              <p className="text-gray-600">
                Every gift makes a difference in the lives we touch
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Frequency Selection */}
              <div className="mb-8">
                <label className="block text-lg font-semibold mb-4">Donation Frequency</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFrequency("one-time")}
                    className={`py-3 px-6 rounded-lg font-semibold transition ${
                      frequency === "one-time"
                        ? "bg-primary-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    One-Time
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("monthly")}
                    className={`py-3 px-6 rounded-lg font-semibold transition ${
                      frequency === "monthly"
                        ? "bg-primary-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div className="mb-8">
                <label className="block text-lg font-semibold mb-4">Donation Amount</label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                  {predefinedAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt);
                        setCustomAmount("");
                      }}
                      className={`py-3 px-4 rounded-lg font-semibold transition ${
                        amount === amt
                          ? "bg-primary-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setAmount("custom")}
                    className={`w-full mb-2 py-3 px-6 rounded-lg font-semibold transition ${
                      amount === "custom"
                        ? "bg-primary-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Custom Amount
                  </button>
                  {amount === "custom" && (
                    <input
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      min="1"
                      required
                    />
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!amount || (amount === "custom" && !customAmount)}
                className="w-full bg-primary-600 text-white py-4 px-8 rounded-lg hover:bg-primary-700 transition font-semibold text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Continue to Payment
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Other Ways to Give</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <FaCreditCard className="text-5xl text-primary-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Text to Give</h3>
              <p className="text-gray-700 mb-4">
                Send a text message to <strong>(555) 123-4567</strong> with the amount you&apos;d like to give.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <FaUniversity className="text-5xl text-primary-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Bank Transfer</h3>
              <p className="text-gray-700 mb-4">
                Set up a direct bank transfer or mail a check to our church office.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statement */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-6">Your Impact</h2>
          <p className="text-xl text-gray-700 mb-8">
            Your generous donations support our worship services, community outreach programs,
            youth and children&apos;s ministries, and missions work around the world. Thank you
            for partnering with us to share the love of Christ!
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-4xl font-bold text-primary-600 mb-2">500+</p>
              <p className="text-gray-600">Families Served Monthly</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-600 mb-2">15</p>
              <p className="text-gray-600">Active Ministries</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-600 mb-2">$250K</p>
              <p className="text-gray-600">Annual Missions Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
