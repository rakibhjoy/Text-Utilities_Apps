import React from "react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div
        className="accordion accordion-flush bg-white shadow-lg rounded-2xl"
        id="accordionFlushExample"
      >
        <div className="accordion-item rounded-2xl overflow-hidden">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed text-lg font-semibold bg-gray-100 hover:bg-gray-200 transition-all"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapseOne"
              aria-expanded="false"
              aria-controls="flush-collapseOne"
            >
              🚀 About TextUtils
            </button>
          </h2>
          <div
            id="flush-collapseOne"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body space-y-6 text-gray-700 leading-relaxed">
              <p>
                <span className="font-bold">TextUtils</span> is a modern, React-based
                text utility application designed for efficiency, flexibility,
                and user comfort. It comes with a <span className="text-indigo-600 font-semibold">Dark/Light mode</span> for
                seamless usage in all environments.
              </p>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">✨ Core Features</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Dark/Light Theme Toggle for better UI experience</li>
                  <li>Text Manipulation Tools via the TextForm component</li>
                  <li>Responsive Navigation with React Router</li>
                  <li>Alert System with auto-dismiss notifications</li>
                </ul>
              </div>

              {/* Components */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">🧩 Components</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Navbar</strong>: Navigation bar with theme toggle</li>
                  <li><strong>TextForm</strong>: Main text editing interface</li>
                  <li><strong>About</strong>: App information</li>
                  <li><strong>Carousel</strong>: Image slideshow</li>
                  <li><strong>Alert</strong>: Feedback notification system</li>
                </ul>
              </div>

              {/* Technical Implementation */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">⚙️ Technical Implementation</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Built with React + React Router v6</li>
                  <li>Uses modern React Hooks (<code>useState</code>, <code>useEffect</code>)</li>
                  <li>Bootstrap & Tailwind for responsive UI</li>
                  <li>Client-side routing with 4 main routes:
                    <ul className="list-inside list-decimal ml-6 mt-1 text-sm">
                      <li><code>/</code> → Home (Text Tools)</li>
                      <li><code>/textform</code> → Text Manipulation</li>
                      <li><code>/about</code> → About Section</li>
                      <li><code>/carousel</code> → Image Slideshow</li>
                    </ul>
                  </li>
                </ul>
              </div>

              {/* State Management */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">🗂️ State Management</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Dark mode state with persistent UI updates</li>
                  <li>Alert system with 2-second auto-dismiss</li>
                  <li>Dynamic theme changes applied to document title & body</li>
                </ul>
              </div>

              <p className="italic text-gray-600">
                👉 TextUtils offers a clean, user-friendly interface for text manipulation,
                with dark mode support for comfortable use in all lighting conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
