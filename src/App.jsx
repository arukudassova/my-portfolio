import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import HeroSlideshow from "./components/HeroSlideshow";
import GalleryLightbox from "./components/GalleryLightbox";
import { artworks, newsletter, education, experience } from "./data/panels";

export default function App() {
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll(".fadeUp");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } }),
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <NavBar />

      {/* Intro quote */}
      <p className="introQuote">Exploring <strong style={{fontWeight: 600}}>people and the planet</strong> to bring a cross-cultural lens to problem-solving.</p>

      {/* Hero Slideshow */}
      <HeroSlideshow />
      <p className="photoCredit">Original photos by Aru</p>

      {/* Profile */}
      <section className="profileSection" id="about" aria-labelledby="profile-name">
        <div className="profileRow fadeUp">
          <img className="profilePhoto" src="/me.png" alt="Aru Kudassova" />
          <div className="profileBioBox">
            <h1 className="profileName" id="profile-name">Aru Kudassova</h1>
            <p>I study Computational Sciences and Sustainability at Minerva University, based in San Francisco, CA.</p>
            <p>Through Minerva’s global rotation model, I’ve gained hands-on industry experience early in my academic journey, collaborating with teams across the U.S., East Asia, Latin America, and Europe on projects spanning data analytics, market intelligence, and digital product strategy.</p>
            <p>As I explore the world, I’m also exploring more about myself – which I enjoy expressing through creative outlets: newsletter, visual art, and more.</p>
            <p>See a snapshot of my professional experience below.</p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="magSection fadeUp" id="education">
        <div className="magSectionInner resumeSectionInner">
          <h2 className="magSectionTitle">Education</h2>
          <div className="magDivider" />
          {education.map((e) => (
            <article className="resumeRow" key={e.school}>
              <p className="resumePeriod">{e.period}</p>
              <div className="resumeDetails">
                <h3 className="resumeTitle"><strong>{e.school}</strong>{e.location && ` · ${e.location}`}</h3>
                <ul className="eduActivities">
                  <li>{e.degree}</li>
                  {e.note && e.note.split("\n").map((line) => <li key={line}>{line}</li>)}
                  {e.newsletterRole && (
                    <li>
                      {e.newsletterRole}: <a href={newsletter.url} className="eduNewsletterLink" target="_blank" rel="noopener noreferrer">Read on Substack</a>
                    </li>
                  )}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Highlighted Experience */}
      <section className="magSection fadeUp" id="experience">
        <div className="magSectionInner resumeSectionInner experienceTimeline">
          <h2 className="magSectionTitle">Highlighted Experience</h2>
          <div className="magDivider" />
          {experience.map((ex) => (
            <article className="resumeRow" key={`${ex.org}-${ex.period}`}>
              <p className="resumePeriod">{ex.period}</p>
              <div className="resumeDetails">
                <h3 className="resumeTitle"><strong>{ex.org}</strong>{ex.location && ` · ${ex.location}`}</h3>
                {ex.title && <p className="expRole">{ex.title}</p>}
                {ex.description && <p className="expDesc">{ex.description}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>


      <footer className="footer">
        <div className="footerInner">
          <div className="footerBio">
            <p className="footerThanks">Thank You for stopping by!</p>
            <a href="mailto:arukudass@gmail.com" className="footerLink">CONTACT ME</a>
          </div>
        </div>
      </footer>

      {artworks.length > 0 && (
          <section className="footerGallery" id="gallery" aria-label="Art gallery">
            <button type="button" className="galleryPreview" onClick={() => setGalleryOpen(true)} aria-label="Open art gallery">
              <span className="galleryStrip" aria-hidden="true">
                {artworks.slice(0, 6).map((art) => (
                  <span key={art.src} className="galleryStripItem" style={{ backgroundImage: `url(${art.src})` }} />
                ))}
              </span>
              <span className="galleryStripOverlay">Get a glimpse of my world</span>
            </button>
          </section>
      )}

      {galleryOpen && artworks.length > 0 && (
        <GalleryLightbox artworks={artworks} onClose={() => setGalleryOpen(false)} />
      )}
    </>
  );
}
