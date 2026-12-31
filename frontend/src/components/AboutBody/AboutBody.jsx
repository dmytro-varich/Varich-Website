import './AboutBody.css';

function AboutBody({ about }) {
  return (
    <div className="about-body">
      <h2 className="about-title">Introduction</h2>
      <p className="about-introduction">{about.introduction}</p>
      <hr className="about-separator" />
      <section className="about-education" aria-labelledby="about-education-title">
        <h2 className="about-title" id="about-education-title">Education</h2>
        <div className="about-education-list">
          {about.education.map(({ institution, description }) => (
            <article className="about-education-item" key={institution}>
              <h3 className="about-institution">{institution}</h3>
              <p className="about-education-description">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <hr className="about-separator" />
      <section className="about-experience" aria-labelledby="about-experience-title">
        <h2 className="about-title" id="about-experience-title">Experience</h2>
        <div className="about-experience-list">
          {about.experience.map(({ role, company, period, description }) => (
            <article className="about-experience-item" key={`${company}-${period}`}>
              <h3 className="about-role">{role}</h3>
              <p className="about-experience-meta">{company} ({period})</p>
              <p className="about-experience-description">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <hr className="about-separator" />
      <section className="about-experience" aria-labelledby="about-volunteering-title">
        <h2 className="about-title" id="about-volunteering-title">Volunteering</h2>
        <article className="about-experience-item">
          <h3 className="about-role">{about.volunteering.role}</h3>
          <p className="about-experience-meta">
            {about.volunteering.company} ({about.volunteering.period})
          </p>
          <p className="about-experience-description">{about.volunteering.description}</p>
        </article>
      </section>
      <hr className="about-separator" />
      <section className="about-languages" aria-labelledby="about-languages-title">
        <h2 className="about-title" id="about-languages-title">Languages</h2>
        <ul className="about-language-list">
          {about.languages.map(({ name, level }) => (
            <li className="about-language" key={name}>
              {name} — {level}
            </li>
          ))}
        </ul>
      </section>
      <hr className="about-separator" />
      <section className="about-interests" aria-labelledby="about-interests-title">
        <h2 className="about-title" id="about-interests-title">Interests</h2>
        <ul className="about-interest-list">
          {about.interests.map((interest) => (
            <li className="about-interest" key={interest}>{interest}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AboutBody;
