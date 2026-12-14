import { sectionId } from "@/lib/site-sections";
import type { Locale } from "@/app/i18n-config";
import {
  getLocalizedResume,
  type LocalizedSkill,
} from "@/data/localized-resume";
import Icon from "./Icon";

function SkillGroup({ title, skills }: { title: string; skills: LocalizedSkill[] }) {
  return (
    <div className="cv-skill-group">
      <h4>{title}</h4>
      <ul className="cv-skill-list">
        {skills.map((skill) => (
          <li key={skill.id}>
            <div className="cv-skill-label">
              <span>{skill.displayName}</span>
              <span>{skill.skillValue}%</span>
            </div>
            <meter
              min={0}
              max={100}
              value={skill.skillValue}
              aria-label={`${skill.displayName}: ${skill.skillValue}%`}
            >
              {skill.skillValue}%
            </meter>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Curriculum({
  locale,
  headingLevel = 2,
}: {
  locale: Locale;
  headingLevel?: 1 | 2;
}) {
  const resume = getLocalizedResume(locale);
  const { labels } = resume;
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section className="wrap cv-section" id={sectionId(locale, "cv")} aria-labelledby="cv-title">
      <div className="cv-heading">
        <Heading className="section-title" id="cv-title">
          {labels.title}
        </Heading>
        <p>{labels.introduction}</p>
      </div>

      <div className="cv-main-grid">
        <div className="cv-experience">
          <h3>{labels.experience}</h3>
          <div className="cv-timeline">
            {resume.experience.map((item, index) => {
              const heading = (
                <>
                  <span className="cv-period">
                    {item.period.replace(/Current$/, labels.current)}
                  </span>
                  <span className="cv-job-heading">
                    <strong>{item.title}</strong>
                    <span>{item.company}</span>
                  </span>
                </>
              );

              return item.description ? (
                <details className="cv-job" key={item.id} open={index === 0}>
                  <summary>{heading}</summary>
                  <p>{item.description}</p>
                </details>
              ) : (
                <article className="cv-job" key={item.id}>
                  <div style={{ padding: "18px 30px 19px 0" }}>{heading}</div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="cv-education">
          <h3>{labels.education}</h3>
          {resume.education.map((item) => (
            <article className="cv-study" key={item.id}>
              <p className="cv-period">{item.period}</p>
              <h4>{item.title}</h4>
              <p className="cv-school">{item.company}</p>
              <p className="cv-study-description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="cv-skills">
        <h3>{labels.skills}</h3>
        <div className="cv-skills-grid">
          <SkillGroup title={labels.backend} skills={resume.skills.backend} />
          <SkillGroup title={labels.frontend} skills={resume.skills.frontend} />
        </div>
      </div>

      <section className="cv-certificates" aria-labelledby="cv-certificates-title">
        <div className="cv-certificates-heading">
          <h3 id="cv-certificates-title">{labels.certificates}</h3>
          <span>{labels.certificateCount(resume.certificates.length)}</span>
        </div>
        <ul className="cv-certificate-list">
          {resume.certificates.map((certificate) => (
            <li key={certificate.id}>
              <div>
                <h4>
                  {certificate.urlCertificate ? (
                    <a className="cv-certificate-link" href={certificate.urlCertificate} target="_blank" rel="noopener noreferrer">
                      {certificate.title}
                      <Icon name="link" />
                      <span className="sr-only"> {labels.newTab}</span>
                    </a>
                  ) : (
                    certificate.title
                  )}
                </h4>
                <p>{certificate.membershipId}</p>
              </div>
              <span className="cv-certificate-date">{certificate.displayDate}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
