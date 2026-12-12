const interests = [
  "Pharmacognosy and medicinal plants",
  "Phytochemistry and phytochemical standardization",
  "Herbal drug development and phytoformulation",
  "Nanotechnology-based herbal drug delivery",
];

const focusAreas = [
  {
    number: "01",
    title: "Thesis & Research",
    description: "A focused space to present thesis objectives, research questions, methodology, experimental work and key findings.",
  },
  {
    number: "02",
    title: "Publications",
    description: "Add journal articles, review papers, conference abstracts and other scholarly contributions.",
  },
  {
    number: "03",
    title: "Academic Experience",
    description: "Showcase teaching experience, academic responsibilities, mentoring and professional development.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">NDK<span>.</span></a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#thesis">Thesis</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="heroText">
          <p className="eyebrow">ACADEMIC PROFILE · RESEARCH PORTFOLIO</p>
          <h1>Nilesh Dnyandeo <em>Khade</em></h1>
          <p className="role">Associate Professor</p>
          <p className="intro">
            Welcome to my academic and research portfolio. This website presents
            my professional experience, research interests, thesis work and
            scholarly contributions.
          </p>
          <div className="actions">
            <a className="button primary" href="#thesis">Explore thesis work</a>
            <a className="button secondary" href="mailto:nlshkhade@gmail.com">Contact me</a>
          </div>
          <div className="stats">
            <div><strong>6.2</strong><span>Years of experience</span></div>
            <div><strong>01</strong><span>Research portfolio</span></div>
          </div>
        </div>
        <div className="heroCard" aria-label="Academic profile card">
          <div className="monogram">NK</div>
          <p className="cardLabel">ACADEMIC PROFILE</p>
          <h2>Research with purpose.<br />Learning through discovery.</h2>
          <div className="cardLine" />
          <p className="cardSmall">Pharmacy · Pharmacognosy · Herbal research</p>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="sectionTag">01 / ABOUT</div>
        <div>
          <h2>Academic profile</h2>
          <p className="sectionLead">
            I am an Associate Professor with 6.2 years of professional
            experience in pharmacy education. This portfolio is designed to
            document my academic journey and provide an overview of my research
            and thesis-related work.
          </p>
          <div className="profileGrid">
            <div><span>Full name</span><strong>Nilesh Dnyandeo Khade</strong></div>
            <div><span>Designation</span><strong>Associate Professor</strong></div>
            <div><span>Experience</span><strong>6.2 years</strong></div>
            <div><span>Email</span><strong><a href="mailto:nlshkhade@gmail.com">nlshkhade@gmail.com</a></strong></div>
          </div>
        </div>
      </section>

      <section className="section research" id="research">
        <div className="sectionTag">02 / RESEARCH</div>
        <div>
          <h2>Research interests</h2>
          <p className="sectionLead">Areas of academic and research interest that can be expanded with specific projects and outcomes.</p>
          <div className="interestList">
            {interests.map((item, index) => (
              <div className="interest" key={item}><span>0{index + 1}</span><p>{item}</p><b>↗</b></div>
            ))}
          </div>
        </div>
      </section>

      <section className="thesisSection" id="thesis">
        <div className="sectionTag">03 / THESIS EXPOSURE</div>
        <div className="thesisContent">
          <p className="eyebrow light">RESEARCH SHOWCASE</p>
          <h2>Thesis work &<br /><em>research journey</em></h2>
          <p className="thesisIntro">
            Use this section to introduce your thesis or dissertation and make
            its academic contribution easy for visitors to understand.
          </p>
          <div className="thesisGrid">
            <article><span>01</span><h3>Research title</h3><p>Add your approved thesis title here.</p></article>
            <article><span>02</span><h3>Research objectives</h3><p>Summarise the main aim and specific objectives of your work.</p></article>
            <article><span>03</span><h3>Methodology</h3><p>Describe key methods, experimental models, analysis and evaluation.</p></article>
            <article><span>04</span><h3>Outcomes & impact</h3><p>Highlight important findings, publications, applications or future scope.</p></article>
          </div>
          <p className="placeholderNote">Replace these prompts with your verified thesis details before publishing.</p>
        </div>
      </section>

      <section className="section contributions">
        <div className="sectionTag">04 / ACADEMIC WORK</div>
        <div>
          <h2>Professional contributions</h2>
          <div className="focusGrid">
            {focusAreas.map((item) => (
              <article className="focusCard" key={item.number}>
                <span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow light">GET IN TOUCH</p>
        <h2>Let’s connect around<br /><em>research and education.</em></h2>
        <p>For academic communication and research-related enquiries:</p>
        <a className="emailLink" href="mailto:nlshkhade@gmail.com">nlshkhade@gmail.com ↗</a>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Nilesh Dnyandeo Khade</span>
        <span>Academic & Research Portfolio</span>
      </footer>
    </main>
  );
}
