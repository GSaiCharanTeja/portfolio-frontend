import {
  Trophy,
  Users,
  Code2,
  BookOpen,
  CalendarDays,
  ArrowUpRight,
  Brain,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useState } from "react";

const activities = [
  {
    year: "2026",
    title: "Hackathons & Coding Events",
    description:
      "Participating in coding challenges and hackathon activities to improve problem-solving, teamwork and practical development skills.",
    icon: Trophy,
    type: "Competition",
    photos: [
      "/activities/hackathon-1.jpg",
      "/activities/hackathon-2.jpg",
      "/activities/hackathon-3.jpg",
      "/activities/hackathon-4.jpg",
    ],
  },

  {
    year: "Ongoing",
    title: "DSA & Problem Solving",
    description:
      "Regularly practicing Data Structures and Algorithms and solving programming problems to strengthen logical thinking.",
    icon: Code2,
    type: "Learning",
    photos: [
      "/activities/coding-1.jpg",
      "/activities/coding-2.jpg",
      "/activities/coding-3.jpg",
    ],
  },

  {
    year: "Ongoing",
    title: "Exploring AI Tools",
    description:
      "I enjoy exploring new AI tools and technologies to discover useful information, improve productivity and learn new concepts.",
    icon: Brain,
    type: "Technology",
    photos: [
      "/activities/ai-1.jpg",
      "/activities/ai-2.jpg",
    ],
  },

  {
    year: "Personal",
    title: "Playing Chess",
    description:
      "I enjoy playing chess as a way to improve strategic thinking, patience and decision-making.",
    icon: Trophy,
    type: "Hobby",
    photos: [
      "/activities/chess-1.jpg",
      "/activities/chess-2.jpg",
    ],
  },

  {
    year: "Personal",
    title: "Playing Volleyball",
    description:
      "I enjoy playing volleyball and participating in team activities that build communication, coordination and teamwork.",
    icon: Users,
    type: "Sports",
    photos: [
      "/activities/volleyball-1.jpg",
      "/activities/volleyball-2.jpg",
      "/activities/volleyball-3.jpg",
    ],
  },

  {
    year: "Ongoing",
    title: "Learning New Things",
    description:
      "I like exploring new technologies, ideas and information whenever I come across something interesting.",
    icon: BookOpen,
    type: "Personal Growth",
    photos: [
      "/activities/learning-1.jpg",
      "/activities/learning-2.jpg",
    ],
  },
];

function Activities() {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const openActivity = (activity) => {
    setSelectedActivity(activity);
    setCurrentPhoto(0);
  };

  const closeActivity = () => {
    setSelectedActivity(null);
    setCurrentPhoto(0);
  };

  const nextPhoto = () => {
    if (!selectedActivity) return;

    setCurrentPhoto((prev) =>
      prev === selectedActivity.photos.length - 1
        ? 0
        : prev + 1
    );
  };

  const previousPhoto = () => {
    if (!selectedActivity) return;

    setCurrentPhoto((prev) =>
      prev === 0
        ? selectedActivity.photos.length - 1
        : prev - 1
    );
  };

  return (
    <>
      <section id="activities" className="activities-section">

        {/* Section Heading */}

        <div className="section-label">
          06 — ACTIVITIES
        </div>

        <h1 className="section-title">
          Beyond <span className="gradient-text">Code</span>
        </h1>

        <p className="activities-intro">
          The activities, experiences and learning experiences that
          contribute to my growth as a software engineer.
        </p>

        {/* Activities Grid */}

        <div className="activities-grid">

          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <article
                className="activity-card"
                key={activity.title}
              >

                {/* Top */}

                <div className="activity-top">

                  <div className="activity-icon">
                    <Icon size={22} />
                  </div>

                  <span className="activity-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* Meta */}

                <div className="activity-meta">
                  <span>{activity.type}</span>
                  <span>{activity.year}</span>
                </div>

                {/* Content */}

                <h2>{activity.title}</h2>

                <p>
                  {activity.description}
                </p>

                {/* View Activity */}

                <button
                  className="activity-view-button"
                  onClick={() => openActivity(activity)}
                >
                  View Activity
                  <ArrowUpRight size={17} />
                </button>

              </article>
            );
          })}

        </div>

        {/* Bottom Summary */}

        <div className="activity-summary">

          <div className="summary-icon">
            <CalendarDays size={24} />
          </div>

          <div>
            <h2>Always Learning</h2>

            <p>
              My goal is to keep learning, building and participating
              in activities that help me become a better software engineer.
            </p>
          </div>

        </div>

      </section>

      {/* =========================
          PHOTO MODAL
      ========================== */}

      {selectedActivity && (
        <div
          className="activity-modal-overlay"
          onClick={closeActivity}
        >

          <div
            className="activity-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="activity-modal-header">

              <div>
                <span className="activity-modal-type">
                  {selectedActivity.type}
                </span>

                <h2>
                  {selectedActivity.title}
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={closeActivity}
              >
                <X size={22} />
              </button>

            </div>

            {/* Main Image */}

            <div className="activity-photo-container">

              <img
                src={selectedActivity.photos[currentPhoto]}
                alt={`${selectedActivity.title} ${currentPhoto + 1}`}
                className="activity-photo"
              />

              {/* Previous */}

              {selectedActivity.photos.length > 1 && (
                <button
                  className="photo-arrow photo-prev"
                  onClick={previousPhoto}
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* Next */}

              {selectedActivity.photos.length > 1 && (
                <button
                  className="photo-arrow photo-next"
                  onClick={nextPhoto}
                >
                  <ChevronRight size={24} />
                </button>
              )}

            </div>

            {/* Photo Counter */}

            <div className="photo-counter">
              {currentPhoto + 1} / {selectedActivity.photos.length}
            </div>

            {/* Thumbnails */}

            <div className="photo-thumbnails">

              {selectedActivity.photos.map((photo, index) => (
                <button
                  key={photo}
                  className={`photo-thumbnail ${
                    currentPhoto === index
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => setCurrentPhoto(index)}
                >
                  <img
                    src={photo}
                    alt=""
                  />
                </button>
              ))}

            </div>

          </div>

        </div>
      )}
    </>
  );
}

export default Activities;