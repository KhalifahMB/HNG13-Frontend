import React, { useEffect, useState } from "react";

const ProfileCard = () => {
  const [time, setTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setTime(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    {
      name: "X (Twitter)",
      url: "https://x.com/KhalifahMB",
      testid: "test-user-social-twitter",
    },
    {
      name: "GitHub",
      url: "https://github.com/KhalifahMB",
      testid: "test-user-social-github",
    },
  ];

  return (
    <div className="profile-wrap">
      <article data-testid="test-profile-card" aria-labelledby="profile-name">
        <figure className="avatar">
          <img
            src="https://pbs.twimg.com/profile_images/1669859185880625154/Uu2e8zcL_400x400.jpg"
            alt="Avatar for Muhammad Ahmad El-kufahn"
            data-testid="test-user-avatar"
          />
        </figure>

        <div className="profile-info">
          <header className="profile-head">
            <div className="head-left">
              <h2 id="profile-name" data-testid="test-user-name">
                Muhammad Ahmad El-kufahn
              </h2>
              <p data-testid="test-user-bio">
                Full-stack developer and data enthusiast passionate about
                building intelligent, user-centered digital solutions. Skilled
                in Python, Django, front-end development, and data-driven design
                — currently exploring AI-powered product experiences.
              </p>
            </div>
            <div className="time-stamp">
              <span data-testid="test-user-time">{time}</span>
            </div>
          </header>

          <nav className="social" aria-label="Social Links">
            <ul data-testid="test-user-social-links">
              {socialLinks.map(({ name, url, testid }) => (
                <li key={testid}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={testid}
                    aria-label={`${name} (opens in new tab)`}
                  >
                    {name} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="meta-grid" aria-label="User interests and dislikes">
            <section className="meta">
              <h3>Hobbies</h3>
              <ul className="meta-list" data-testid="test-user-hobbies">
                <li>Coding</li>
                <li>UI/UX Design</li>
                <li>Reading</li>
                <li>Exploring AI tools</li>
              </ul>
            </section>

            <section className="meta">
              <h3>Dislikes</h3>
              <ul className="meta-list" data-testid="test-user-dislikes">
                <li>Cluttered interfaces</li>
                <li>Slow performance</li>
                <li>Poor documentation</li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ProfileCard;
