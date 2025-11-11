import { useState } from "react";

import logo from "./assets/logo.png";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

import adobe from "./assets/adobe.png";
import behance from "./assets/behance.png";
import figma from "./assets/figma.png";
import lovable from "./assets/lovable.png";
import marvel from "./assets/marvel.png";
import insta from "./assets/insta.png";
import dribble from "./assets/dribble.png";
import framer from "./assets/framer.png";
import linkedin from "./assets/linkedin.png";
import webflow from "./assets/webflow.png";
import sketch from "./assets/sketch.png";
import balsamiq from "./assets/balsamiq.png";


import dalalUx from "./assets/dalalUx.png";
import dalalUi from "./assets/dalalUi.png";
import DonationIos from "./assets/DonationIos.png";
import DonationAndroid from "./assets/DonationAndroid.png";
import DoantionWeb from "./assets/DoantionWeb.png";
import DonationUx from "./assets/DonationUx.png";

function App() {
  const [activeTab, setActiveTab] = useState("case studies");
  const tabs = ["Case studies", "Experience", "Certifications", "Stack"];

  const caseStudies = [
    {
      title: "Dalal Street",
      description: "UI Case Study",
      image: dalalUi,
      link: "https://www.behance.net/gallery/233905179/Dalal-street-UI-Presentation",
    },
    {
      title: "Dalal Street",
      description: "UX Case Study",
      image: dalalUx,
      link: "https://www.behance.net/gallery/233858195/Dalal-street-KYC-UX-Case-Study",
    },

    {
      title: "Donation",
      description: "Web Presentation",
      image: DoantionWeb,
      link: "https://www.behance.net/gallery/233905179/Dalal-street-UI-Presentation",
    },
    {
      title: "Donation",
      description: "iOS Presentation",
      image: DonationIos,
      link: "https://www.behance.net/gallery/180294981/DO-NATION-iOS-Presentation",
    },
    {
      title: "Donation",
      description: "Android Presentation",
      image: DonationAndroid,
      link: "https://www.behance.net/gallery/136967069/DO-NATION-Android-Presentation",
    },
    {
      title: "Donation",
      description: "UX Case Study",
      image: DonationUx,
      link: "https://www.behance.net/gallery/136966249/DO-NATION-UX-Case-Study",
    },
  ];


  // 👉 Experience Data
  const experiences = [
    {
      company: "TealVue Software Solutions Pvt Ltd",
      role: "UX/UI Designer · Full time",
      location: "Chennai, India",
      period: "Jun 2024 – Jun 2025",
      projects: [
        {
          client: "Client: Aetram Infotech Pvt Ltd",
          subProjects: [
            {
              title: "CFD Trading Platform",
              detail:
                "Designed the user experience and interface for web and mobile CFD trading platforms, from research to production, ensuring seamless integration with cross-functional teams.",
            },
            {
              title: "Indian Analytics",
              detail:
                "Created the interface for a trading analytics platform for the Indian stock market, featuring data-driven dashboards and tools, and ensuring seamless real-time data integration.",
            },
            {
              title: "Bullion Trading",
              detail:
                "Led the design of a web and mobile Bullion app, focusing on market updates, price trends, and portfolio management Designed interactive charts, notifications, and intuitive navigation for a seamless user experience.",
            },
          ],
        },
      ],
    },
    {
      company: "Dowelltech Technologies",
      role: "Product Designer - Freelancer",
      location: "Chennai, India",
      period: "Nov 2023 – Mar 2025",
      projects: [
        {
          client: "Employee Portal - Service Design",
          detail:
            "Collabrated with clients needs to establish from user flow, Information Architecture, wireframing, visual concepts and hand-on exports to development team.",
        },
      ],
    },
    {
      company: "Enrich Money",
      role: "UX/UI Designer - Full time",
      location: "Chennai, India",
      period: "Apr 2022 – Aug 2023",
      projects: [
        {
          client: "ORCA- Online Trading Web and Mobile App & Website",
          detail:
            "Responsive Web Design, User Interface Design of KYC, Mobile App, Trading Platforms, Website updation, landing page, digital creatives has huge part of my collabration by following material Ul guidelines. Teamwork and cross functional for Design Thinking, User centric design Information Architecture and convert into rapid prototyping.",
        },
      ],
    },
  ];


  // 👉 Certifications Data
  const certifications = [
    // {
    //   title: "NISM Series-VIII: Equity Derivatives",
    //   subtitle: "69.25% · 2025",
    //   link: "https://drive.google.com/drive/u/0/folders/1TEWXioEuDhcclERbMeboOOv8CWth0Ibr",
    // },
    {
      title: "Certificate of Membership",
      subtitle: "IxDF The Interaction Design Foundation · 2024",
      link: "#", // no link provided
    },
    {
      title: "Google UX Design Professional Certificate",
      subtitle: "Coursera · 2022",
      link: "https://drive.google.com/drive/u/0/folders/1TEWXioEuDhcclERbMeboOOv8CWth0Ibr",
    },
    {
      title: "User Experience Design Fundamentals",
      subtitle: "Udemy · 2021",
      link: "https://drive.google.com/drive/u/0/folders/1TEWXioEuDhcclERbMeboOOv8CWth0Ibr",
    },
  ];


  // 👉 Stack Data
  const techStack = [
    { name: "Figma", src: figma },
    { name: "Adobe CC", src: adobe },
    { name: "Sketch", src: sketch },
    { name: "Lovable", src: lovable },
    { name: "Framer", src: framer },
    { name: "Webflow", src: webflow },
    { name: "Marvel App", src: marvel },
    { name: "Balsamiq", src: balsamiq }
  ];

  // 👉 Social Links Data (replace "#" with your real links)
  const socialLinks = [
    {
      name: "Behance",
      icon: behance,
      link: "https://www.behance.net/kalaiselvan-ux"
    },
    {
      name: "Instagram",
      icon: insta,
      link: "https://www.instagram.com/kalaiselvan_ux/?hl=en"
    },
    {
      name: "Dribbble",
      icon: dribble,
      link: "https://dribbble.com/Kalaiselvan_ux"
    },
    {
      name: "LinkedIn",
      icon: linkedin,
      link: "https://www.linkedin.com/in/kalai-selvan-ux/"
    },
  ];


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-6 py-12 sm:py-16">
        <div className="flex flex-col sm:gap-8 text-left">
          {/* Profile Image */}
         <div className="mx-0">
  <img
    src={logo}
    alt="Profile"
    className="w-24 sm:w-28 md:w-32 lg:w-40 xl:w-48 h-auto"
  />
</div>


          {/* Intro Text */}
          <div className="mt-6 sm:mt-0">
            <h1 className="text-3xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
              Hey, I’m <span className="">Kalai Selvan</span>.
            </h1>

            <div className="mt-1 space-y-1">
              <p className="font-semibold text-lg text-gray-800">
                Product Designer
              </p>
              <p className="text-gray-500 text-base">Chennai, India</p>
              <p className="flex items-center justify-start gap-2 text-base text-gray-500 mt-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                Available for Work
              </p>
            </div>

            <p className="text-gray-600 mt-5 leading-relaxed text-base sm:text-lg">
              UX Designer with 3+ years of fintech and freelance experience.
              Passionate about{" "}
              <span className="font-medium">psychology</span>, user perspective,
              problem solving, iteration and product/interaction design.
            </p>

            {/* Social Icons */}
            <div className="flex justify-start gap-1 mt-6">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 rounded-full flex items-center justify-center w-14 h-14 hover:bg-gray-100 transition"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-8 h-8 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>


      {/* Tabs */}
     <div className="max-w-5xl mx-auto px-6">
  <div className="flex flex-nowrap gap-3 pb-3 overflow-x-auto no-scrollbar">
    {tabs.map((tab) => (
      <button
        key={tab}
        onClick={() => setActiveTab(tab.toLowerCase())}
        className={`px-5 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
          activeTab === tab.toLowerCase()
            ? "bg-black text-white shadow-md"
            : "text-gray-600 hover:bg-gray-200"
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
</div>

      {/* Case Studies */}
   {activeTab === "case studies" && (
  <div className="max-w-5xl mx-auto px-6 mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {caseStudies.map((study, i) => (
      <a
        key={i}
        href={study.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group block bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden"
      >
        <img
          src={study.image}
          alt={study.title}
          className="w-full h-80 object-cover"
        />
        <div className="p-4 flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {study.title}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              {study.description}
            </p>
          </div>
          <ArrowRightIcon className="w-5 h-5 text-gray-700 group-hover:translate-x-1 transition-transform" />
        </div>
      </a>
    ))}
  </div>
)}



      {/* Experience */}
      {activeTab === "experience" && (
        <div className="max-w-5xl mx-auto px-6 mt-8 text-gray-900">
          <div className="space-y-10 text-sm sm:text-base">
            {experiences.map((exp, i) => (
              <div key={i}>
                {/* Company Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{exp.company}</h3>
                    <p className=" font-medium">{exp.role}</p>
                    <p className="text-gray-500">{exp.location}</p>
                  </div>
                  <p className="text-gray-400 mt-1 sm:mt-0">{exp.period}</p>
                </div>

                {/* Projects */}
                <div className="mt-4 space-y-3 text-gray-700">
                  {exp.projects.map((proj, j) => (
                    <div key={j} className="space-y-2">
                      {proj.client && (
                        <p className="font-semibold text-gray-800">{proj.client}</p>
                      )}

                      <div className="space-y-2 pl-5 border-l-2 border-gray-200">
                        {proj.subProjects ? (
                          proj.subProjects.map((sub, k) => (
                            <div key={k}>
                              <p className="font-semibold text-gray-900">{sub.title}</p>
                              <p className="text-gray-600">{sub.detail}</p>
                            </div>
                          ))
                        ) : (
                          <p className="text-gray-600">{proj.detail}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {activeTab === "certifications" && (
        <div className="max-w-5xl mx-auto px-6 mt-8">
          <div className="divide-y divide-gray-200 text-sm sm:text-base">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{cert.title}</h3>
                  <p className="text-gray-500">{cert.subtitle}</p>
                </div>
                <a
                  href={cert.link}
                  className=" hover:underline text-sm font-medium mt-2 sm:mt-0"
                >
                  View
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stack */}
    {activeTab === "stack" && (
  <div className="max-w-5xl mx-auto px-6 mt-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {techStack.map((tool, i) => (
        <div
          key={i}
          className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition p-4"
        >
          <img src={tool.src} alt={tool.name} className="w-8 h-8" />
          <span className="text-gray-900 font-medium text-base">
            {tool.name}
          </span>
        </div>
      ))}
    </div>
  </div>
)}


      {/* Footer */}
      <footer className="border-t border-gray-200 py-6 mt-10 max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between text-[16px] text-gray-600 gap-4">
          <a
            href="mailto:kalaiselvan.uxdesigner@gmail.com"
            className="hover: font-medium"
          >
            kalaiselvan.uxdesigner@gmail.com
          </a>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover: font-medium"
          >
            Resume
          </a>

          <div className="flex gap-4">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80"
              >
                <img src={social.icon} alt={social.name} className="w-8 h-8" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
