import React from 'react';
import '../styles/about.css';

const AboutMe = () => {
  return (
    <main className="about-page" data-testid="test-about-page" aria-label="About Me Page">
      <div className="about-container">
        <header className="about-header">
          <h1>About Me</h1>
          <p>A reflection on my journey and aspirations in the HNG13 Frontend program.</p>
        </header>

        <section className="about-section" data-testid="test-about-bio">
          <h2>My Bio</h2>
          <div className="content">
            <p>
              Hello! I'm a passionate developer with a deep love for creating meaningful digital experiences.
              My journey into web development began with curiosity and has evolved into a genuine passion for
              crafting user-centric applications that solve real-world problems.
            </p>
            <p>
              I believe in the power of clean code, thoughtful design, and continuous learning. When I'm not
              coding, you'll find me exploring new technologies, contributing to open-source projects, or
              mentoring fellow developers in their journey.
            </p>
            <p>
              My approach to development is holistic - I consider not just the technical implementation,
              but also the user experience, accessibility, and long-term maintainability of every project I work on.
            </p>
          </div>
        </section>

        <section className="about-section" data-testid="test-about-goals">
          <h2>My Goals in the HNG13 Program</h2>
          <div className="content">
            <ul className="goals-list">
              <li>
                <h3>Master Modern React Development</h3>
                <p>
                  Deepen my understanding of React ecosystem, including advanced hooks, context management,
                  and performance optimization techniques.
                </p>
              </li>
              <li>
                <h3>Build Production-Ready Applications</h3>
                <p>
                  Develop scalable, maintainable applications that follow industry best practices for
                  code organization, testing, and deployment.
                </p>
              </li>
              <li>
                <h3>Enhance My Design-to-Code Skills</h3>
                <p>
                  Improve my ability to translate complex designs into pixel-perfect, responsive,
                  and accessible user interfaces.
                </p>
              </li>
              <li>
                <h3>Collaborate Effectively</h3>
                <p>
                  Work seamlessly with designers, backend developers, and other stakeholders to
                  deliver high-quality products within deadlines.
                </p>
              </li>
              <li>
                <h3>Stay Current with Industry Trends</h3>
                <p>
                  Keep up with the rapidly evolving frontend landscape and integrate new tools
                  and methodologies into my workflow.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="about-section" data-testid="test-about-confidence">
          <h2>Areas Where I Need to Build Confidence</h2>
          <div className="content">
            <div className="confidence-areas">
              <div className="confidence-item">
                <h3>Complex State Management</h3>
                <p>
                  While I'm comfortable with basic state management, I want to gain more confidence
                  with complex application state using tools like Redux, Zustand, or advanced React patterns.
                </p>
              </div>
              <div className="confidence-item">
                <h3>Performance Optimization</h3>
                <p>
                  I understand the basics of React performance, but I'd like to become more proficient
                  in identifying bottlenecks and implementing advanced optimization techniques.
                </p>
              </div>
              <div className="confidence-item">
                <h3>Testing Strategies</h3>
                <p>
                  While I can write basic tests, I want to develop confidence in comprehensive testing
                  strategies including unit, integration, and end-to-end testing.
                </p>
              </div>
              <div className="confidence-item">
                <h3>Advanced TypeScript</h3>
                <p>
                  I'm comfortable with TypeScript basics, but I'd like to master advanced type
                  patterns and leverage TypeScript's full potential in large applications.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" data-testid="test-about-future-note">
          <h2>A Note to My Future Self</h2>
          <div className="content future-note">
            <blockquote>
              <p>
                Dear Future Me,
              </p>
              <p>
                As you're reading this, remember the excitement and determination you felt at the
                beginning of this journey. The challenges you're facing now - whether they're
                debugging complex issues, learning new frameworks, or collaborating on team projects -
                are all stepping stones to the developer you're becoming.
              </p>
              <p>
                Don't forget to celebrate the small wins. Every bug you fix, every feature you implement,
                and every concept you grasp is progress. The imposter syndrome you might be feeling is
                normal - use it as fuel to keep learning and growing.
              </p>
              <p>
                Stay curious, be kind to yourself and others, and remember that the best developers are
                those who never stop learning. The community you're building relationships with now will
                be invaluable throughout your career.
              </p>
              <p>
                Keep coding, keep dreaming, and trust the process.
              </p>
              <footer>
                — You, at the start of an amazing journey
              </footer>
            </blockquote>
          </div>
        </section>

        <section className="about-section" data-testid="test-about-extra">
          <h2>Additional Thoughts & Reflections</h2>
          <div className="content">
            <div className="extra-thoughts">
              <div className="thought-item">
                <h3>On Learning</h3>
                <p>
                  I've learned that the best way to master something is to teach it to others.
                  That's why I'm committed to sharing my knowledge through blog posts, mentoring,
                  and contributing to the developer community.
                </p>
              </div>

              <div className="thought-item">
                <h3>On Problem Solving</h3>
                <p>
                  Every bug is a puzzle waiting to be solved. I've developed a methodical approach:
                  understand the problem, break it down, research solutions, implement, and test.
                  This systematic thinking has served me well beyond coding.
                </p>
              </div>

              <div className="thought-item">
                <h3>On Collaboration</h3>
                <p>
                  The best projects come from diverse teams working together. I value different
                  perspectives and believe that inclusive environments lead to better solutions
                  and more innovative products.
                </p>
              </div>

              <div className="thought-item">
                <h3>On the Future</h3>
                <p>
                  The frontend landscape is constantly evolving, and that's what makes it exciting.
                  I'm looking forward to contributing to this evolution and maybe even influencing
                  the direction of web development in my own small way.
                </p>
              </div>
            </div>

            <div className="personal-mission">
              <h3>My Mission</h3>
              <p>
                To create digital experiences that are not just functional and beautiful,
                but also accessible, inclusive, and meaningful to the people who use them.
                Technology should serve humanity, and I want to be part of making that vision a reality.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutMe;
