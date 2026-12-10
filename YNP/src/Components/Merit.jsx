import React from 'react';

export default function MeritListSection() {
  const plans = [
    {
      label: "B PHARMACY",
      pdfLink: "/docs/admissions/bpharm-merit-list-2026-27.pdf",
      description:
        "View the official B Pharmacy Merit List containing the finalized list of shortlisted candidates based on academic qualifications.",
    },
    {
      label: "D PHARMACY",
      pdfLink: "/docs/admissions/dpharm-merit-list-2026-27.pdf",
      description:
        "Access the D Pharmacy Merit List with complete details of eligible students selected for the academic year.",
    },
    {
      label: "DSY FINAL MERIT LIST",
      pdfLink: "/docs/admissions/dsy-merit-list-2026-27.pdf",
      description:
        "Check the DSY (Direct Second Year) Final Merit List including updated rankings and allotments.",
    },
  ];

  return (
    <div className="min-h-fit py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-normal text-center text-gray-900 mb-16">
          Merit Lists
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 flex flex-col"
            >
              <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 mb-6 self-start">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700 tracking-wider">
                  {plan.label}
                </span>
              </div>

              <p className="text-gray-500 leading-relaxed mb-8 flex-grow">
                {plan.description}
              </p>

              <a
                href={plan.pdfLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-black text-white font-medium py-4 rounded-full hover:bg-gray-800 transition-colors duration-200"
              >
                View Merit List
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
