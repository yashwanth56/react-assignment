function About() {
  return (
    <section className="about">
      <div className="about-left">
        <h2>
          Tomorrow should
          <br />
          be better than today
        </h2>

        <p>
          We are a team of strategists,
          designers communicators,
          researchers. Together, we believe
          that progress only happens when
          you refuse to play things safe.
        </p>

        <button>Read More →</button>
      </div>

      <div className="about-right">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978"
          alt="meeting"
        />
      </div>
    </section>
  );
}

export default About;