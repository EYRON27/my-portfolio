import "./styles/Home.css";

export default function Home() {
  return (
    <div className="home" id="home">
      <div className="home-content">
        <h1>
          Hi, I'm <span className="highlight">Aaron Cañada</span>
        </h1>
        <h2>Front-End Developer & IT Student</h2>
        <p>
          I'm passionate about creating clean, interactive, and responsive web
          applications. I love building modern designs and turning ideas into
          real projects using React.js and web technologies.
        </p>
        <a href="#projects" className="btn">
          View My Projects
        </a>
      </div>

      <div className="home-image">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Aaron Cañada Profile"
        />
      </div>
    </div>
  );
}