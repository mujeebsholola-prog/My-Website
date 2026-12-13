import { useState } from 'react';
import { AdminDashboard, ClientReviews, QuestionForm } from './ClientHub';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Feather,
  FileText,
  Mail,
  Menu,
  MessageCircle,
  PenLine,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';

const navItems = [
  ['About', 'about'],
  ['Services', 'services'],
  ['Selected work', 'work'],
  ['Reviews', 'reviews'],
  ['My approach', 'approach'],
  ['Questions', 'questions'],
  ['FAQ', 'faq'],
  ['Contact', 'contact'],
] as const;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Thoughtful reading. Considered editing. Stronger stories.</span>
      </div>

      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          onClick={closeMenu}
          aria-label="Emily home"
        >
          <span className="wordmark-mark">e.</span>
          <span className="wordmark-name">
            EMILY <small>EDITORIAL</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          className={menuOpen ? 'main-nav is-open' : 'main-nav'}
          aria-label="Main navigation"
        >
          {navItems.map(([label, target]) => (
            <a key={target} href={`#${target}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="https://www.fiverr.com/emily_3426/alpha-or-beta-read-fantasy-historical-sci-fiction-thriller-horror-mystery-novel" target="_blank" rel="noreferrer">
            Hire me on Fiverr <ArrowUpRightIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> INDEPENDENT BOOK EDITOR & BETA
              READER
            </p>
            <h1>
              Your story deserves
              <br />
              <em>to be understood.</em>
            </h1>
            <p className="hero-description">
              Thoughtful reader feedback and careful editorial support for
              writers who want their manuscripts to connect, communicate, and
              leave a lasting impression.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#services">
                Explore my services <ArrowRight size={16} />
              </a>
              <a className="button button-fiverr" href="https://www.fiverr.com/emily_3426/alpha-or-beta-read-fantasy-historical-sci-fiction-thriller-horror-mystery-novel" target="_blank" rel="noreferrer">
                Visit my Fiverr gig <ArrowUpRightIcon />
              </a>
              <a className="text-link" href="#work">
                View selected work <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-rule" />
              <span>
                Every manuscript has a voice. My job is to help it come through.
              </span>
            </div>
          </div>
          <div className="hero-art hero-portrait">
            <img src="/resources/emily-portrait.jpg" alt="Emily, independent book editor and beta reader" />
            <p className="hero-photo-caption">A reader first. An editor with care.</p>
          </div>
          <div className="hero-bottom">
            <span>FICTION & NONFICTION</span>
            <span>READING · FEEDBACK · EDITING</span>
            <span>BASED ON THE AUTHOR'S INTENT</span>
          </div>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-grid">
            <p className="eyebrow">THE HEART OF THE WORK</p>
            <p className="intro-statement">
              A good story deserves more than a quick read. It deserves{' '}
              <em>attention, honesty,</em> and an editorial eye that sees both
              the details and the bigger picture.
            </p>
          </div>
        </section>

        <section className="section-wrap about-section section-pad" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <span className="section-index">01 — ABOUT</span>
          </div>
          <div className="about-grid">
            <div className="about-copy about-copy-wide">
              <h2>
                Reading closely.
                <br />
                <em>Thinking deeply.</em>
              </h2>
              <p className="large-copy">
                I'm Emily. I work with authors who care about the stories
                they're telling and the experience they're creating for readers.
              </p>
              <p>
                My approach brings together the perspective of an engaged reader
                and the care of an editor. I look beyond whether a sentence
                works on the page. I pay attention to what a scene communicates,
                how characters develop, where a story gathers momentum, and
                whether the author's intention reaches the reader.
              </p>
              <p>
                Whether I'm providing beta reading feedback or editing a
                manuscript, my aim is to be honest, constructive, and respectful
                of the writer's voice.
              </p>
              <a className="text-link underlined" href="#approach">
                Discover my approach <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">HOW I CAN HELP</p>
                <h2 className="section-title">
                  Two ways to move
                  <br />
                  <em>your manuscript forward.</em>
                </h2>
              </div>
              <span className="section-index">02 — SERVICES</span>
            </div>
            <div className="service-grid">
              <article className="service-card service-card-light">
                <div className="service-photo">
                  <img
                    src="https://images.pexels.com/photos/6284258/pexels-photo-6284258.jpeg?cs=srgb&dl=pexels-cottonbro-6284258.jpg&fm=jpg"
                    alt="Gentle daylight falls over a reader's hands holding an open book."
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-top">
                  <span className="service-number">01</span>
                  <BookOpen size={27} strokeWidth={1.3} />
                </div>
                <p className="eyebrow">THE READER'S PERSPECTIVE</p>
                <h3>Beta Reading</h3>
                <p className="service-lead">
                  Understand how your story lands with a thoughtful, attentive
                  reader.
                </p>
                <p className="service-body">
                  Beta reading looks at the manuscript as a complete reading
                  experience. The feedback helps you see what is engaging
                  readers, where they may become confused, and which parts of
                  the story could benefit from further development.
                </p>
                <ul className="service-list">
                  <li>
                    <Check size={15} /> Plot, structure & story consistency
                  </li>
                  <li>
                    <Check size={15} /> Character development & motivation
                  </li>
                  <li>
                    <Check size={15} /> Pacing, tension & reader engagement
                  </li>
                  <li>
                    <Check size={15} /> Emotional impact & clarity
                  </li>
                  <li>
                    <Check size={15} /> Honest, constructive reader feedback
                  </li>
                </ul>
                <a className="service-link" href="#contact">
                  Discuss beta reading <ArrowRight size={16} />
                </a>
              </article>
              <article className="service-card service-card-dark">
                <div className="service-photo">
                  <img
                    src="https://images.pexels.com/photos/5336909/pexels-photo-5336909.jpeg?cs=srgb&dl=pexels-tima-miroshnichenko-5336909.jpg&fm=jpg"
                    alt="A person making notes in a notebook with a pencil, illustrating the care behind editorial work."
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-top">
                  <span className="service-number">02</span>
                  <PenLine size={27} strokeWidth={1.3} />
                </div>
                <p className="eyebrow">THE EDITORIAL PERSPECTIVE</p>
                <h3>Book Editing</h3>
                <p className="service-lead">
                  Give your writing greater clarity while keeping your voice
                  unmistakably yours.
                </p>
                <p className="service-body">
                  Editing brings care and consistency to the language on the
                  page. The level of editing depends on your manuscript and
                  goals, with attention to readability, correctness, flow, and
                  the author's intended style.
                </p>
                <ul className="service-list">
                  <li>
                    <Check size={15} /> Grammar, spelling & punctuation
                  </li>
                  <li>
                    <Check size={15} /> Sentence clarity & readability
                  </li>
                  <li>
                    <Check size={15} /> Consistency & language flow
                  </li>
                  <li>
                    <Check size={15} /> Word choice & expression
                  </li>
                  <li>
                    <Check size={15} /> Respect for authorial voice
                  </li>
                </ul>
                <a className="service-link" href="#contact">
                  Discuss book editing <ArrowRight size={16} />
                </a>
              </article>
            </div>
            <p className="services-footnote">
              <Sparkles size={14} /> The right level of support depends on your
              manuscript, goals, and preferred editing scope.
            </p>
          </div>
        </section>

        <section className="section-wrap work-section section-pad" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A LOOK AT THE PROCESS</p>
              <h2 className="section-title">
                Work that speaks
                <br />
                <em>for itself.</em>
              </h2>
            </div>
            <span className="section-index">03 — SELECTED WORK</span>
          </div>
          <p className="work-intro">
            A look at the kind of close, story-aware feedback I provide. This anonymised example is based on a completed full-manuscript beta-reading report, with client and manuscript details kept private.
          </p>
          <article className="featured-case-study">
            <div className="case-study-top">
              <div>
                <p className="eyebrow">FEATURED BETA-READING PROJECT</p>
                <h3>Full-length science-fiction novel</h3>
                <p className="case-study-subtitle">An anonymised example of a completed manuscript assessment</p>
              </div>
              <span className="case-study-stamp">COMPLETED<br/>PROJECT</span>
            </div>
            <div className="case-study-grid">
              <div><span className="case-label">THE SCOPE</span><p>Review of an eighteen-scene novel and epilogue, including chapter-level reactions, an opening-section response, and an overall assessment of the reading experience.</p></div>
              <div><span className="case-label">WHAT I EXAMINED</span><ul><li>Character motivation, development, and emotional credibility</li><li>Plot progression, pacing, tension, and scene impact</li><li>World-building rules, dates, figures, and continuity</li><li>Narrative perspective, repeated beats, and unresolved threads</li></ul></div>
              <div><span className="case-label">THE FEEDBACK</span><p>Reader-led, scene-specific observations balanced with a full-manuscript view: what stayed with me, where my attention shifted, what confused me, and what I wanted the story to explore further.</p></div>
              <div><span className="case-label">REVISION PRIORITIES</span><p>The report identified continuity checks, repeated scenes and dialogue patterns, point-of-view clarity, dropped story threads, and areas where the central questions could remain more open.</p></div>
            </div>
            <div className="case-study-footer"><span>SCIENCE FICTION · FULL-MANUSCRIPT BETA READING</span><span>CLIENT DETAILS WITHHELD FOR CONFIDENTIALITY</span></div>
          </article>
          <div className="privacy-note">
            <span className="privacy-mark">✳</span>
            <p>
              Client confidentiality matters. Only work samples that are
              approved for public display will appear in this portfolio.
            </p>
          </div>
        </section>

        <ClientReviews />

        <section className="approach-section section-pad" id="approach">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">THOUGHTFUL FROM START TO FINISH</p>
                <h2 className="section-title">
                  A clear process.
                  <br />
                  <em>A considered result.</em>
                </h2>
              </div>
              <span className="section-index">04 — MY APPROACH</span>
            </div>
            <div className="approach-story-grid">
              <figure className="approach-reading-photo">
                <img
                  src="https://images.pexels.com/photos/5239561/pexels-photo-5239561.jpeg?cs=srgb&dl=pexels-anete-lusina-5239561.jpg&fm=jpg"
                  alt="An open book resting on an armchair in a quiet reading space."
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  A little room to slow down and read closely.
                  <a href="https://www.pexels.com/photo/opened-book-of-literary-work-on-sofa-5239561/" target="_blank" rel="noreferrer">
                    Photo by Anete Lusina / Pexels
                  </a>
                </figcaption>
              </figure>
              <div className="process-list">
              <div className="process-item">
                <span className="process-no">01</span>
                <div>
                  <h3>Understand the manuscript</h3>
                  <p>
                    We begin with your goals, genre, audience, and the kind of
                    support you need.
                  </p>
                </div>
                <BookOpen size={22} />
              </div>
              <div className="process-item">
                <span className="process-no">02</span>
                <div>
                  <h3>Read with intention</h3>
                  <p>
                    I pay attention to the details while keeping the complete
                    story and reader experience in view.
                  </p>
                </div>
                <Quote size={22} />
              </div>
              <div className="process-item">
                <span className="process-no">03</span>
                <div>
                  <h3>Prepare useful feedback</h3>
                  <p>
                    Your manuscript receives considered observations or edits
                    shaped around the agreed scope.
                  </p>
                </div>
                <FileText size={22} />
              </div>
              <div className="process-item">
                <span className="process-no">04</span>
                <div>
                  <h3>Deliver with care</h3>
                  <p>
                    You receive organised, constructive work that gives you a
                    clearer basis for your next revision.
                  </p>
                </div>
                <Feather size={22} />
              </div>
            </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">BEFORE WE BEGIN</p>
                <h2 className="section-title">A few things you<br /><em>might be wondering.</em></h2>
              </div>
              <span className="section-index">05 — FAQ</span>
            </div>
            <div className="faq-layout">
              <p className="faq-intro">Choosing someone to read or edit your manuscript is a personal decision. Here are answers to the questions authors often have before getting started.</p>
              <div className="faq-list">
                <details className="faq-item">
                  <summary>What is the difference between beta reading and book editing?</summary>
                  <p>Beta reading focuses on the experience of reading your manuscript: the story, characters, pacing, clarity, and the places that engage or lose a reader. Book editing focuses on the writing itself, including grammar, punctuation, sentence clarity, consistency, and flow. The right choice depends on what you want help with.</p>
                </details>
                <details className="faq-item">
                  <summary>Do you work with fiction and nonfiction?</summary>
                  <p>Yes. I offer reading and editing support for fiction and nonfiction. Send me a short description of your book and its genre through Fiverr so we can confirm that the service is a good fit.</p>
                </details>
                <details className="faq-item">
                  <summary>What kind of feedback will I receive?</summary>
                  <p>For beta reading, I provide reader-focused observations about the manuscript, including what is working, where I need more clarity, and how the story develops across its scenes. The exact format and depth depend on the package and scope agreed for the project.</p>
                </details>
                <details className="faq-item">
                  <summary>Will editing change my writing voice?</summary>
                  <p>No. My aim is to improve clarity and consistency while respecting your style and the way you want the book to sound. I do not treat every manuscript as if it should be written in the same voice.</p>
                </details>
                <details className="faq-item">
                  <summary>Do you accept every genre and manuscript length?</summary>
                  <p>Each project is different. Share your genre, approximate word count, and what you need before ordering. I can then confirm whether the scope and available package are suitable.</p>
                </details>
                <details className="faq-item">
                  <summary>How do I check prices and delivery time?</summary>
                  <p>My current package details, pricing, and delivery estimates are listed on Fiverr. If your manuscript needs a different scope, message me there before placing an order.</p>
                </details>
                <details className="faq-item">
                  <summary>How do I get started?</summary>
                  <p>Visit my Fiverr gig and send a message with your book's genre, word count, and the kind of support you're looking for. We can clarify the scope before you order.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <QuestionForm />

        <section className="contact-section section-pad" id="contact">
          <div className="section-wrap contact-grid">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" /> YOUR STORY, THE NEXT STEP
              </p>
              <h2>
                Let's give your
                <br />
                <em>
                  manuscript the care
                  <br />
                  it deserves.
                </em>
              </h2>
            </div>
            <div className="contact-copy">
              <p>
                Tell me a little about your manuscript, where you are in the
                writing process, and the kind of support you're looking for. We
                can start with a conversation about what would help your work
                most.
              </p>
              <a className="button button-cream fiverr-contact mail-contact" href="mailto:emilyperker01@gmail.com?subject=Book%20Editing%20or%20Beta%20Reading%20Enquiry">
                Email me directly <Mail size={16} />
              </a>
              <p className="contact-email-line">
                <span>Email</span>
                <a href="mailto:emilyperker01@gmail.com">emilyperker01@gmail.com</a>
              </p>
              <a className="text-link contact-fiverr-link" href="https://www.fiverr.com/emily_3426/alpha-or-beta-read-fantasy-historical-sci-fiction-thriller-horror-mystery-novel" target="_blank" rel="noreferrer">
                Prefer Fiverr? Visit my gig <ArrowUpRightIcon />
              </a>
              <p className="contact-small-note">Send a short note about your manuscript, genre, word count, and the support you're looking for. I'll use that information to understand your project.</p>
              <a className="text-link contact-back" href="#home">Back to top <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <AdminDashboard />

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">e.</span>
          <span className="wordmark-name">
            EMILY <small>EDITORIAL</small>
          </span>
        </a>
        <span>Thoughtful reading. Considered editing.</span>
        <a href="https://www.fiverr.com/emily_3426/alpha-or-beta-read-fantasy-historical-sci-fiction-thriller-horror-mystery-novel" target="_blank" rel="noreferrer">Find me on Fiverr <ArrowUpRightIcon /></a>
        <a href="#admin" aria-label="Administrator sign in">Admin</a>
        <span>© {new Date().getFullYear()} Emily. All rights reserved.</span>
      </footer>
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={15} className="arrow-diagonal" />;
}

export default App;
