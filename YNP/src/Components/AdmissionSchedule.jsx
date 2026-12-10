import React from "react";

export default function AdmissionScheduleSection() {
  const schedules = [
    {
      label: "B PHARMACY",
      pdfLink: "/docs/admissions/bpharm-admission-notice-2026-27.pdf",
      description:
        "View the official Admission Schedule for B Pharmacy .",
    },
    {
      label: "D PHARMACY",
      pdfLink: "/docs/admissions/dpharm-admission-notice-2026-27.pdf",
      description:
        "Access the D Pharmacy Admission Schedule  .",
    },
    {
      label: "DSY ADMISSION",
      pdfLink: "/docs/admissions/dsy-admission-notice-2026-27.pdf",
      description:
        "Check the DSY (Direct Second Year) Admission Schedule 2026–27.",
    },
  ];

  return (
    <div className="min-h-fit py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-normal text-center text-gray-900 mb-16">
          Admission Schedule 2026-27
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schedules.map((schedule, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 flex flex-col"
            >
              <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 mb-6 self-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700 tracking-wider">
                  {schedule.label}
                </span>
              </div>

              <p className="text-gray-500 leading-relaxed mb-8 flex-grow">
                {schedule.description}
              </p>

              <a
                href={schedule.pdfLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-black text-white font-medium py-4 rounded-full hover:bg-gray-800 transition-colors duration-200"
              >
                View Admission Schedule
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
