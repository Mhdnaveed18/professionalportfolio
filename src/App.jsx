import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import Button from './components/Button'
import ProjectCard from './components/ProjectCard'
import Footer from './components/Footer'
import projects from './data/projects'

// Resolve profile image from src/assets/profile.* (png/jpg/jpeg/webp)
const PROFILE = Object.values(import.meta.glob('./assets/profile.{png,jpg,jpeg,webp}', { eager: true, as: 'url' }))[0];

export default function App() {
  // Reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('in-view');
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div id="home" className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <header className="max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-14 md:pb-24 reveal">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-xs font-semibold text-black/50 mb-3">Full‑Stack Developer</p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[#1d1d1f]">
              Hi, I’m Mohd Naveed – Full-Stack Developer
            </h1>
            <p className="mt-5 text-lg text-black/70 max-w-xl">
              I build modern, scalable web apps that help businesses grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#contact">Hire Me</Button>
              <Button href="#contact" variant="ghost">Let’s Connect</Button>
            </div>
          </div>
          <div className="neumo rounded-3xl p-2 md:p-3 overflow-hidden">
            <div className="aspect-square md:aspect-[4/5] w-full rounded-2xl overflow-hidden neumo-inset">
              {PROFILE ? (
                <img src={PROFILE} alt="Profile photo" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-white to-gray-100" />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* About */}
      <Section id="about" eyebrow="About Me" title="Turning ideas into polished products">
        <div className="max-w-3xl text-black/80 leading-relaxed space-y-4">
          <p>
            Hi! I’m Mohd Naveed, a Full-Stack Developer with 2+ years of experience building modern, scalable, and business-focused web applications. I specialize in React, Tailwind CSS, and Spring Boot, with hands-on experience in MongoDB, MySQL, JWT Authentication, AWS, and Razorpay integration.
          </p>
          <p>
            I create websites and applications that are not only functional but also visually appealing, mobile-responsive, and user-friendly. From e-commerce platforms and food delivery apps to hotel booking systems and file-sharing applications, my projects showcase clean code, best practices, and innovative solutions that help businesses grow.
          </p>
          <p>
            I’m passionate about turning ideas into high-performing digital solutions and love working on projects that challenge me to think creatively while delivering tangible results. Let’s connect and bring your next project to life!
          </p>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" eyebrow="Skills" title="What I work with">
        {(() => {
          const skills = ['React', 'Tailwind CSS', 'Spring Boot', 'MongoDB', 'MySQL', 'AWS', 'Razorpay', 'JWT', 'Redux'];

          // Inline SVG icons for each skill (now with colorful brand accents)
          const Icon = ({ name }) => {
            const props = { className: 'w-7 h-7 md:w-8 md:h-8 shrink-0' };
            switch (name) {
              case 'React':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.6">
                    <circle cx="12" cy="12" r="2" fill="#61DAFB" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-60 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.5" />
                  </svg>
                );
              case 'TypeScript':
                return (
                  <svg {...props} viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="16" rx="2" fill="#3178C6" />
                    <text x="7" y="16" fill="#ffffff" fontFamily="ui-sans-serif, system-ui" fontSize="9" fontWeight="800">TS</text>
                  </svg>
                );
              case 'Tailwind':
              case 'Tailwind CSS':
                return (
                  <svg {...props} viewBox="0 0 48 28" fill="#38BDF8">
                    <path d="M14 10c2-8 16-8 18 0 1 4 5 6 8 6-2 8-16 8-18 0-1-4-5-6-8-6z" />
                  </svg>
                );
              case 'Spring Boot':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#6DB33F" strokeWidth="1.8">
                    <path d="M7 3h10l4 4v10l-4 4H7l-4-4V7l4-4z" />
                    <path d="M9.5 12a2.5 2.5 0 105 0 2.5 2.5 0 00-5 0z" />
                  </svg>
                );
              case 'Java':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                    <path d="M7 18c3 2 7 2 10 0M6 15c4 2 8 2 12 0" stroke="#007396" />
                    <path d="M12 4c2 2 0 3-1 4s0 2 2 3" stroke="#F89820" />
                  </svg>
                );
              case 'MongoDB':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="#47A248">
                    <path d="M12 2s4 4 4 9-3 9-4 11c-1-2-4-6-4-11s4-9 4-9z" />
                  </svg>
                );
              case 'MySQL':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                    <path d="M3 12c0-5 18-5 18 0 0 5-18 5-18 0z" stroke="#00758F" />
                    <path d="M7 12c0 2 10 2 10 0" stroke="#F29111" />
                  </svg>
                );
              case 'JWT':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                    <path d="M12 2v20M2 12h20" stroke="#5E5DF0" />
                    <path d="M5 5l14 14M19 5L5 19" stroke="#F23F6D" />
                  </svg>
                );
              case 'AWS':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#FF9900" strokeWidth="1.6">
                    <path d="M4 6h16v12H4z" />
                    <path d="M4 10h16" />
                  </svg>
                );
              case 'Razorpay':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="#0C4F8C">
                    <path d="M6 18l9-12h3l-9 12H6z" />
                  </svg>
                );
              case 'Vite':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#646CFF" strokeWidth="1.6">
                    <path d="M12 3l9 4-9 14L3 7l9-4z" />
                  </svg>
                );
              case 'Docker':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#2496ED" strokeWidth="1.6">
                    <rect x="3" y="11" width="3" height="3" />
                    <rect x="6" y="8" width="3" height="3" />
                    <rect x="9" y="11" width="3" height="3" />
                    <rect x="12" y="8" width="3" height="3" />
                    <rect x="15" y="11" width="3" height="3" />
                    <path d="M2 16h20c0 3-3 4-6 4H8c-3 0-6-1-6-4z" />
                  </svg>
                );
              case 'Redux':
                return (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#764ABC" strokeWidth="1.6">
                    <path d="M7 13c-2.5 0-4 2-4 3.5S4 20 7 20c2 0 3.5-1 4.5-3 1.5 3 4 4 6 4 3 0 4.5-2 4.5-3.5S20 14 18 14" />
                    <circle cx="7" cy="13" r="1.2" fill="#764ABC" />
                    <circle cx="18" cy="14" r="1.2" fill="#764ABC" />
                    <circle cx="12" cy="17" r="1.2" fill="#764ABC" />
                  </svg>
                );
              default:
                return (
                  <div className="w-6 h-6 md:w-7 md:h-7 rounded-md bg-black/5 flex items-center justify-center text-[10px] font-bold">
                    {name.slice(0,2).toUpperCase()}
                  </div>
                );
            }
          };

          const mid = Math.ceil(skills.length / 2);
          const rows = [skills.slice(0, mid), skills.slice(mid)];
          return (
            <div className="space-y-4">
              {rows.map((row, rIdx) => (
                <div key={rIdx} className="flex flex-wrap items-stretch justify-center gap-4 md:gap-5">
                  {row.map((skill, i) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 md:gap-3.5 px-5 py-3 md:px-6 md:py-4 rounded-2xl bg-white border border-black/5 text-base md:text-lg font-semibold neumo-inset float-tilt will-change-transform hover:-translate-y-0.5 hover:scale-[1.06] hover:shadow-[0_16px_44px_rgba(0,113,227,0.22)]"
                      style={{ animationDelay: `${(i % 5) * 0.18 + (rIdx ? 0.1 : 0)}s` }}
                    >
                      <Icon name={skill} />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          );
        })()}
      </Section>

      {/* Capabilities (moved from hero) */}
      <Section id="capabilities" eyebrow="Capabilities" title="Where I add value">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { k:'Backend', v:'Spring Boot, REST, Microservices' },
            { k:'Frontend', v:'React, Vite, Tailwind' },
            { k:'Databases', v:'MongoDB, MySQL' },
            { k:'Security', v:'JWT, RBAC' },
            { k:'Cloud', v:'AWS (S3, EC2, CloudFront)' },
            { k:'Payments', v:'Razorpay' },
          ].map((item, i) => (
            <div key={i} className="neumo-inset rounded-2xl p-4">
              <p className="text-xs uppercase tracking-wider text-black/60">{item.k}</p>
              <p className="text-sm md:text-base font-semibold text-[#1d1d1f]">{item.v}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" eyebrow="Projects" title="Selected work">
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Let’s build something great">
        <div className="neumo rounded-3xl p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Let’s Connect</h3>
              <p className="text-black/70 mb-5">Reach me on WhatsApp or Instagram, or drop an email. I usually respond within 24 hours.</p>
              <div className="flex flex-wrap gap-3">
                <a href="https://wa.me/918341626986?text=Hi%20Naveed%2C%20I%27d%20like%20to%20discuss%20a%20project" target="_blank" rel="noreferrer" className="neumo-inset px-4 py-2 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(0,113,227,0.18)]">WhatsApp</a>
                <a href="https://instagram.com/naveedx7" target="_blank" rel="noreferrer" className="neumo-inset px-4 py-2 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(0,113,227,0.18)]">Instagram</a>
                <a href="mailto:mhdnaveed18" className="neumo-inset px-4 py-2 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(0,113,227,0.18)]">Email</a>
              </div>
            </div>
            <form onSubmit={(e)=>e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="neumo-inset rounded-xl px-4 py-3 w-full outline-none" placeholder="Name" required />
                <input type="email" className="neumo-inset rounded-xl px-4 py-3 w-full outline-none" placeholder="Email" required />
              </div>
              <textarea rows={5} className="neumo-inset rounded-xl px-4 py-3 w-full outline-none" placeholder="Message" required />
              <Button>Send Message</Button>
            </form>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  )
}
