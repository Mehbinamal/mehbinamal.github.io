import { useState, type ReactNode } from "react";
import { portfolio } from "../data.js";

type TileProps = {
  className?: string;
  delay?: number;
  children: ReactNode;
};

function Tile({ className = "", delay = 0, children }: TileProps) {
  return (
    <div
      className={`tile ${className}`}
      style={{ animationDelay: `${delay * 0.08}s` }}
    >
      {children}
    </div>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const explicitTheme = document.documentElement.dataset.theme;
    if (explicitTheme === "light" || explicitTheme === "dark") {
      return explicitTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  };

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
      <span>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-top">
        <a className="wordmark" href="#top" aria-label="Amal Mehabin P, home">
          AM<span>.</span>
        </a>
        <p className="header-note">{portfolio.subtitle}</p>
        <ThemeToggle />
      </div>
      <nav className="site-nav" aria-label="Main navigation">
        {portfolio.navigation.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function HeroTile() {
  const { hero } = portfolio;

  return (
    <Tile className="hero-tile" delay={0}>
      <p className="availability">
        <span className="availability-dot" aria-hidden="true" />
        {hero.availability}
      </p>
      <h1>
        {hero.titleStart}
        <em>{hero.titleEmphasis}</em>
        {hero.titleEnd}
      </h1>
      <p className="hero-copy">{hero.description}</p>
      <a className="text-link" href={hero.linkHref}>
        {hero.linkText} <span aria-hidden="true">↓</span>
      </a>
    </Tile>
  );
}

function PhotoTile() {
  const [hasPhoto, setHasPhoto] = useState(true);
  const { photo } = portfolio;

  return (
    <Tile className="photo-tile" delay={1}>
      {hasPhoto ? (
        <picture className="portrait">
          <source srcSet={photo.webp} type="image/webp" />
          <img
            src={photo.jpeg}
            alt={photo.alt}
            loading="eager"
            onError={() => setHasPhoto(false)}
          />
        </picture>
      ) : (
        <div className="portrait-placeholder" aria-hidden="true">
          <span className="silhouette-head" />
          <span className="silhouette-body" />
        </div>
      )}
      <span className="photo-sticker">{photo.sticker}</span>
    </Tile>
  );
}

function StatTile({
  value,
  label,
  detail,
  delay,
}: {
  value: string;
  label: string;
  detail: string;
  delay: number;
}) {
  return (
    <Tile className="stat-tile" delay={delay}>
      <p className="eyebrow">{label}</p>
      <p className="stat-value">{value}</p>
      <p className="stat-detail">{detail}</p>
    </Tile>
  );
}

function MarqueeTile() {
  const topics = portfolio.marquee.topics;
  const content = topics.join(" · ");

  return (
    <Tile className="marquee-tile" delay={4}>
      <h2 className="visually-hidden">{portfolio.marquee.label}</h2>
      <p className="visually-hidden">{content}</p>
      <div className="marquee-viewport" aria-hidden="true">
        <div className="marquee-track" aria-hidden="true">
          <span>{content} · </span>
          <span>{content} · </span>
        </div>
      </div>
    </Tile>
  );
}

type Project = (typeof portfolio.projects)[number];

function ProjectContent({
  project,
  index,
  showLinks = false,
}: {
  project: Project;
  index: number;
  showLinks?: boolean;
}) {
  return (
    <>
      <div className="project-topline">
        <span className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-main">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <ul className="project-tags" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {showLinks && (
        <div className="project-links">
          {project.href && (
            <a href={project.href} target="_blank" rel="noreferrer">
              {project.hrefLabel ?? "View project"} <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.repoHref && (
            <a href={project.repoHref} target="_blank" rel="noreferrer">
              Source code <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
      {project.href && !showLinks && (
        <span className="project-arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </>
  );
}

function ProjectTile({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const className = `tile project-tile project-tile-${index + 1}`;
  const style = { animationDelay: `${(5 + index) * 0.08}s` };
  const hasMultipleLinks =
    Boolean(project.href && project.repoHref && project.href !== project.repoHref);
  const content = (
    <ProjectContent
      project={project}
      index={index}
      showLinks={hasMultipleLinks}
    />
  );

  return project.href && !hasMultipleLinks ? (
    <a
      className={className}
      style={style}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title} — open project`}
    >
      {content}
    </a>
  ) : (
    <article className={className} style={style}>
      {content}
    </article>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="content-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function AboutSection() {
  const { about } = portfolio;

  return (
    <section id="about" className="content-section" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow="Off the headline"
        title={about.title}
      />
      <div className="about-layout">
        <div className="about-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a
            className="resume-link"
            href={portfolio.resumeHref}
            target="_blank"
            rel="noreferrer"
          >
            View résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const { experience } = portfolio;

  return (
    <section
      id="experience"
      className="content-section"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        id="experience-title"
        eyebrow="Work & community"
        title={experience.title}
      />
      <ol className="experience-list">
        {experience.entries.map((entry) => (
          <li className="experience-entry" key={entry.title}>
            <div className="experience-title">
              <h3>{entry.title}</h3>
              <p>{entry.organization}</p>
            </div>
            <div className="experience-detail">
              <p className="experience-period">{entry.period}</p>
              <p>{entry.description}</p>
              <ul className="tag-list">
                {entry.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EducationSection() {
  const { education } = portfolio;

  return (
    <section
      id="education"
      className="content-section"
      aria-labelledby="education-title"
    >
      <SectionHeading
        id="education-title"
        eyebrow="What I’ve studied"
        title={education.title}
      />
      <div className="education-grid">
        {education.entries.map((entry) => (
          <article className="education-card" key={entry.degree}>
            <p className="education-period">{entry.period}</p>
            <h3>{entry.degree}</h3>
            <p className="education-institution">{entry.institution}</p>
            <p className="education-description">{entry.description}</p>
            {entry.achievements.length > 0 && (
              <ul className="tag-list">
                {entry.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function AchievementsSection() {
  const { achievements } = portfolio;

  return (
    <section
      id="achievements"
      className="content-section"
      aria-labelledby="achievements-title"
    >
      <SectionHeading
        id="achievements-title"
        eyebrow="A moment worth keeping"
        title={achievements.title}
      />
      <div className="achievement-list">
        {achievements.entries.map((achievement) => (
          <article className="achievement-card" key={achievement.placement}>
            <p className="achievement-placement">{achievement.placement}</p>
            <div>
              <h3>{achievement.title}</h3>
              <p>{achievement.detail}</p>
            </div>
            <span className="achievement-mark" aria-hidden="true">✳</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  const { skills } = portfolio;

  return (
    <section id="skills" className="content-section" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Things in my toolkit"
        title={skills.title}
        description={skills.description}
      />
      <div className="skills-content">
        <div className="skills-list">
          {skills.categories.map((category) => (
            <div className="skills-category" key={category.name}>
              <h3>{category.name}</h3>
              <ul className="tag-list">
                {category.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="skills-stats">
          {skills.stats.map((stat) => (
            <div className="skills-stat" key={stat.label}>
              <span>{stat.value}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { contact } = portfolio;

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <p className="eyebrow">Find me elsewhere</p>
        <h2 id="contact-title">{contact.eyebrow}</h2>
        <a className="contact-cta" href={`mailto:${portfolio.email}`}>
          {contact.titleStart}
          <em>{contact.titleEmphasis}</em>
          <span aria-hidden="true"> →</span>
        </a>
        <a className="contact-email-link" href={`mailto:${portfolio.email}`}>
          {portfolio.email}
        </a>
        <a
          className="contact-phone"
          href={`tel:${portfolio.phone.replace(/[^\d+]/g, "")}`}
        >
          {portfolio.phone}
        </a>
        <p className="contact-location">{portfolio.location}</p>
      </div>
      <div className="contact-socials">
        {portfolio.socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit Amal’s ${social.label} profile`}
          >
            <span className="social-symbol" aria-hidden="true">
              {social.symbol}
            </span>
            <span className="social-label">{social.label}</span>
            <span className="social-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {portfolio.name}</span>
      <a href="#top">{portfolio.contact.footerLink}</a>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <div className="page-shell" id="top">
      <Header />
      <main>
        <div className="bento-grid">
          <HeroTile />
          <PhotoTile />
          {portfolio.stats.map((stat, index) => (
            <StatTile
              key={stat.label}
              {...stat}
              delay={index + 2}
            />
          ))}
          <MarqueeTile />
          <section
            id="projects"
            className="projects-section"
            aria-labelledby="projects-heading"
          >
            <div className="section-intro">
              <p className="eyebrow">{portfolio.projectsHeading.eyebrow}</p>
              <h2 id="projects-heading">{portfolio.projectsHeading.title}</h2>
            </div>
            <div className="projects-grid">
              {portfolio.projects.map((project, index) => (
                <ProjectTile
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </section>
        </div>
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <AchievementsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
