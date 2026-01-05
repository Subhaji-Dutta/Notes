
import './about.css';

const About = () => {
  return (
    <div className="about-container">
      <h1>About This App</h1>
      <p className="intro">
        <strong>Notes</strong> is a simple, fast, and reliable place to organize your thoughts, 
        tasks, and ideas. We believe that productivity should be easy, distraction-free, and stress-less. 
        That’s why this app was built to help you capture everything that matters — without unnecessary complexity.
        Built using <strong>React.js</strong>, it focuses on performance, clean UI, and
        responsive design.
      </p>

      <section className="features">
        <h2>✨ Key Features</h2>
        <ul>
          <li>📝 Create and manage notes or to-do items.</li>
          <li>🗑️ Delete tasks when they are no longer needed.</li>
          <li>💾 Automatically save your data in your browser.</li>
          <li>🔄 Keep your list safe even after refreshing or reopening the app</li>
        </ul>
        Everything is stored locally on your device, so your data stays private and instantly available.
      </section>
       <section className="features">
        <h2>🎯 Why We Built This</h2>
        <p>In a world full of complicated apps and distractions, we wanted something that just works.</p>
        <p>This app was created for people who:</p>
        <ul>
          <li>📝 Want to stay organized.</li>
          <li>🗑️ Like clean and simple interfaces</li>
          <li>💾 Don’t want to lose their data after reloading a page</li>
          <li>🔄 Prefer speed and privacy</li>
        </ul>
        No logins. No clutter. Just your notes and your focus.
      </section>
      <section className="about-dev">
        <h2>🔐 Your Privacy</h2>
        <p>
          Your data is stored only in your browser using local storage.
          Nothing is uploaded, shared, or tracked. You are always in control of your information.
        </p>
        </section>

      <section className="tech-stack">
        <h2>🧩 Tech Stack</h2>
        <ul>
          <li>React.js (Functional Components + Hooks)</li>
          <li>CSS3 (Flexbox, Responsive Design)</li>
          <li>JavaScript (ES6+)</li>
          <li>LocalStorage API</li>
        </ul>
      </section>
      <section className="about-dev">
        <h2>❤️ Final Words</h2>
        <p>
           This app is designed to make your daily life a little more organized and a lot less stressful.
           Whether it’s a shopping list, work tasks, or personal reminders — we’ve got you covered.

           Stay productive. Stay focused.
        </p>
        </section>

      <section className="about-dev">
        <h2>👨‍💻 About the Developer</h2>
        <p>
          Developed by <strong>Subhajit Dutta</strong> — a passionate Web Developer and
          aspiring Tech Industrialist focused on combining full-stack development,
          data analytics, and robotics into innovative projects.
        </p>
        <p>
          🌐 <a href="https://github.com/Subhaji-Dutta" target="_blank" rel="noreferrer">
            GitHub Profile
          </a>
        </p>
      </section>

      <footer>
        <p>Version 1.0.0 • Last Updated:January 2026</p>
      </footer>
    </div>
  );
};

export default About;
