import { useState } from 'react'
import './App.css'

const pages = ['Home', 'About', 'Academics', 'Facilities', 'Events', 'Admission', 'Contact']

const schoolPrograms = [
  {
    name: 'Primary School',
    grades: 'Grades 1 - 5',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
    description:
      'A child-friendly program with languages, mathematics, environmental studies, art, reading, and activity-based learning.',
  },
  {
    name: 'Middle School',
    grades: 'Grades 6 - 8',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
    description:
      'A balanced curriculum that builds science, social studies, mathematics, computer literacy, communication, and confidence.',
  },
  {
    name: 'High School',
    grades: 'Grades 9 - 12',
    image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=80',
    description:
      'Academic preparation with laboratories, career guidance, coding, project work, leadership activities, and exam support.',
  },
]

const facilities = [
  {
    name: 'Smart classrooms',
    image: 'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=800&q=80',
    text: 'Digital boards and comfortable classrooms for interactive teaching.',
  },
  {
    name: 'Science laboratories',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    text: 'Practical spaces for physics, chemistry, biology, and experiments.',
  },
  {
    name: 'Computer lab',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    text: 'Modern systems for coding, web development, and digital literacy.',
  },
  {
    name: 'Library',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
    text: 'Quiet reading and research space with academic reference books.',
  },
  {
    name: 'Sports ground',
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80',
    text: 'Outdoor space for fitness, team games, and sports competitions.',
  },
  {
    name: 'Art and music room',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
    text: 'Creative studio for music, drawing, craft, and cultural practice.',
  },
  {
    name: 'School transport',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    text: 'Organized transport support with safe pickup and drop routes.',
  },
  {
    name: 'Counselling room',
    image: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=800&q=80',
    text: 'Guidance space for student wellness, mentoring, and career support.',
  },
]

const events = [
  {
    date: '18 Jul',
    title: 'Science Exhibition',
    image: 'https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?auto=format&fit=crop&w=900&q=80',
    description: 'Students present working models, experiments, and innovation projects.',
  },
  {
    date: '05 Aug',
    title: 'Sports Day',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80',
    description: 'Track events, team games, fitness challenges, and prize distribution.',
  },
  {
    date: '22 Sep',
    title: 'Cultural Fest',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
    description: 'Dance, music, drama, art display, and parent participation.',
  },
]

const schoolSearchItems = [
  {
    category: 'About',
    title: 'School vision',
    description: 'Responsible, curious, confident learners with clear thinking and strong communication.',
    page: 'About',
  },
  {
    category: 'About',
    title: 'Teaching approach',
    description: 'Classroom teaching supported by labs, activities, assessments, counselling, and parent feedback.',
    page: 'About',
  },
  ...schoolPrograms.map((program) => ({
    category: 'Academics',
    title: program.name,
    description: `${program.grades}. ${program.description}`,
    page: 'Academics',
  })),
  ...facilities.map((facility) => ({
    category: 'Facilities',
    title: facility.name,
    description: facility.text,
    page: 'Facilities',
  })),
  ...events.map((event) => ({
    category: 'Events',
    title: event.title,
    description: `${event.date}. ${event.description}`,
    page: 'Events',
  })),
  {
    category: 'Admission',
    title: 'Admission enquiry',
    description: 'Apply online with name, phone, email, class selection, and message validation.',
    page: 'Admission',
  },
  {
    category: 'Contact',
    title: 'School office',
    description: 'Address, phone, email, and office hours for parent enquiries.',
    page: 'Contact',
  },
]

const initialForm = {
  name: '',
  phone: '',
  email: '',
  className: '',
  message: '',
}

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [notification, setNotification] = useState('')

  const normalizedSearch = searchQuery.trim().toLowerCase()
  const searchResults = schoolSearchItems.filter((item) => {
    const searchableText = `${item.category} ${item.title} ${item.description}`.toLowerCase()
    return !normalizedSearch || searchableText.includes(normalizedSearch)
  })

  function goToPage(page) {
    setActivePage(page)
    setNotification('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function updateField(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setNotification('')
  }

  function validateForm() {
    const nextErrors = {}
    const phonePattern = /^[0-9]{10}$/
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (formData.name.trim().length < 3) {
      nextErrors.name = 'Please enter a valid name.'
    }

    if (!phonePattern.test(formData.phone.trim())) {
      nextErrors.phone = 'Phone number must contain 10 digits.'
    }

    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.className) {
      nextErrors.className = 'Please select a class.'
    }

    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.'
    }

    return nextErrors
  }

  function submitAdmission(event) {
    event.preventDefault()
    const formErrors = validateForm()
    setErrors(formErrors)

    if (Object.keys(formErrors).length > 0) {
      setNotification('Please correct the highlighted fields before submitting.')
      return
    }

    setNotification(`Thank you, ${formData.name}. Your admission enquiry has been submitted.`)
    setFormData(initialForm)
  }

  return (
    <main>
      <header className="site-header">
        <nav className="navbar" aria-label="Main navigation">
          <button className="brand" type="button" onClick={() => goToPage('Home')}>
            Green Valley School
          </button>
          <div className="nav-menu">
            {pages.map((page) => (
              <button
                className={activePage === page ? 'active' : ''}
                key={page}
                type="button"
                onClick={() => goToPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {notification && (
        <div className={notification.startsWith('Thank') ? 'toast success' : 'toast error'} role="status">
          {notification}
        </div>
      )}

      <section className="top-search" aria-label="Website search">
        <div className="top-search-inner">
          <label htmlFor="school-search">Search</label>
          <input
            id="school-search"
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search library, admission, sports, computer lab, email..."
            type="search"
            value={searchQuery}
          />
        </div>

        {searchQuery.trim() && (
          <div className="top-search-results">
            <div className="search-count">
              {searchResults.length} result{searchResults.length === 1 ? '' : 's'} found
            </div>

            {searchResults.length > 0 ? (
              <div className="search-results compact">
                {searchResults.map((item) => (
                  <article key={`${item.category}-${item.title}`}>
                    <span>{item.category}</span>
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                    <button type="button" onClick={() => goToPage(item.page)}>
                      Open {item.page}
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-search">
                <h2>No result found</h2>
                <p>Try searching for admission, library, event, sports, classroom, or contact.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {activePage === 'Home' && (
        <section className="page hero-page">
          <div className="home-hero">
            <div className="hero-copy">
              <p className="label">Admissions Open 2026</p>
              <h1>Learning today, leading tomorrow.</h1>
              <p>
                Green Valley School is a complete learning campus with strong academics,
                disciplined teaching, sports, creativity, and technology education.
              </p>
              <div className="hero-actions">
                <button className="primary-btn" type="button" onClick={() => goToPage('Admission')}>
                  Apply for Admission
                </button>
                <button className="outline-btn" type="button" onClick={() => goToPage('About')}>
                  Learn About School
                </button>
              </div>

              <div className="home-stats" aria-label="School highlights">
                <span><strong>25+</strong> Years</span>
                <span><strong>1200+</strong> Students</span>
                <span><strong>60+</strong> Teachers</span>
              </div>
            </div>

            <aside className="principal-card">
              <img
                alt="Students learning in a classroom"
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80"
              />
              <div>
                <p className="label">Principal Message</p>
                <h2>Welcome to Green Valley</h2>
                <p>
                  We focus on knowledge, values, confidence, communication, and practical
                  skills so students are ready for school life and future careers.
                </p>
              </div>
            </aside>
          </div>

          <div className="home-feature-row">
            <article>
              <span>01</span>
              <h2>Strong Academics</h2>
              <p>Structured teaching, regular assessment, and personal attention.</p>
            </article>
            <article>
              <span>02</span>
              <h2>Modern Campus</h2>
              <p>Labs, library, sports spaces, transport, and digital classrooms.</p>
            </article>
            <article>
              <span>03</span>
              <h2>Future Skills</h2>
              <p>Computer science, communication, teamwork, and leadership practice.</p>
            </article>
          </div>

        </section>
      )}

      {activePage === 'About' && (
        <section className="page content-page">
          <div className="page-heading">
            <p className="label">About Us</p>
            <h1>A realistic school environment for complete student growth</h1>
            <p>
              Green Valley School combines academics, co-curricular activities, safe
              campus systems, parent communication, and student mentoring.
            </p>
          </div>
          <div className="about-layout">
            <article>
              <img
                alt="Teacher helping students in class"
                src="https://images.unsplash.com/photo-1577896852618-445f9e6f36e1?auto=format&fit=crop&w=700&q=80"
              />
              <h2>Our Vision</h2>
              <p>
                To prepare responsible, curious, confident learners who can think
                clearly, communicate well, and contribute positively to society.
              </p>
            </article>
            <article>
              <img
                alt="Students learning together"
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80"
              />
              <h2>Our Approach</h2>
              <p>
                Classroom teaching is supported by labs, activities, projects,
                assessments, counselling, and regular parent feedback.
              </p>
            </article>
            <article>
              <img
                alt="School building and campus"
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=700&q=80"
              />
              <h2>School Strength</h2>
              <p>
                Experienced teachers, structured timetable, disciplined campus,
                digital classrooms, sports coaching, and academic monitoring.
              </p>
            </article>
          </div>
        </section>
      )}

      {activePage === 'Academics' && (
        <section className="page content-page">
          <div className="page-heading">
            <p className="label">Academics</p>
            <h1>School programs for every stage of learning</h1>
            <p>
              Our academic structure supports students from early learning to senior
              school with clear subjects, activities, assessments, and guidance.
            </p>
          </div>

          <div className="program-grid">
            {schoolPrograms.map((program) => (
              <article className="program-card" key={program.name}>
                <img alt={`${program.name} students`} src={program.image} />
                <div>
                  <span>{program.grades}</span>
                  <h2>{program.name}</h2>
                  <p>{program.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {activePage === 'Facilities' && (
        <section className="page content-page">
          <div className="page-heading">
            <p className="label">Facilities</p>
            <h1>Campus spaces that support learning</h1>
            <p>Students learn better when classrooms, labs, libraries, and activity areas are well planned.</p>
          </div>
          <div className="facility-grid">
            {facilities.map((facility) => (
              <article key={facility.name}>
                <img alt={facility.name} src={facility.image} />
                <div>
                  <span>Available</span>
                  <h2>{facility.name}</h2>
                  <p>{facility.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {activePage === 'Events' && (
        <section className="page content-page">
          <div className="page-heading">
            <p className="label">Events</p>
            <h1>School news and upcoming activities</h1>
            <p>Events help students practise teamwork, creativity, public speaking, fitness, and leadership.</p>
          </div>
          <div className="event-grid">
            {events.map((event) => (
              <article className="event-card" key={event.title}>
                <img alt={event.title} src={event.image} />
                <div>
                  <span>{event.date}</span>
                  <h2>{event.title}</h2>
                  <p>{event.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {activePage === 'Admission' && (
        <section className="page content-page admission-page">
          <div className="page-heading">
            <p className="label">Admission Enquiry</p>
            <h1>Apply for admission</h1>
          </div>

          <form className="admission-form" onSubmit={submitAdmission} noValidate>
            <label>
              Parent / Student Name
              <input
                className={errors.name ? 'invalid' : ''}
                name="name"
                onChange={updateField}
                placeholder="Example: Ranga Kumar"
                type="text"
                value={formData.name}
              />
              {errors.name && <small>{errors.name}</small>}
            </label>

            <label>
              Phone Number
              <input
                className={errors.phone ? 'invalid' : ''}
                name="phone"
                onChange={updateField}
                placeholder="10 digit mobile number"
                type="tel"
                value={formData.phone}
              />
              {errors.phone && <small>{errors.phone}</small>}
            </label>

            <label>
              Email Address
              <input
                className={errors.email ? 'invalid' : ''}
                name="email"
                onChange={updateField}
                placeholder="student@example.com"
                type="email"
                value={formData.email}
              />
              {errors.email && <small>{errors.email}</small>}
            </label>

            <label>
              Select Class
              <select
                className={errors.className ? 'invalid' : ''}
                name="className"
                onChange={updateField}
                value={formData.className}
              >
                <option value="">Choose class</option>
                <option>Primary School</option>
                <option>Middle School</option>
                <option>High School</option>
                <option>Senior Computer Science Elective</option>
              </select>
              {errors.className && <small>{errors.className}</small>}
            </label>

            <label className="full-field">
              Message
              <textarea
                className={errors.message ? 'invalid' : ''}
                name="message"
                onChange={updateField}
                placeholder="Tell us what information you need."
                rows="5"
                value={formData.message}
              />
              {errors.message && <small>{errors.message}</small>}
            </label>

            <button className="submit-btn" type="submit">Submit Enquiry</button>
          </form>
        </section>
      )}

      {activePage === 'Contact' && (
        <section className="page content-page contact-page">
          <div className="page-heading">
            <p className="label">Contact</p>
            <h1>Visit or contact Green Valley School</h1>
            <p>Our office team is available for campus visits, admission enquiries, transport details, and academic information.</p>
          </div>
          <div className="contact-grid">
            <article>
              <h2>Address</h2>
              <p>123 Education Road, City Center, India</p>
            </article>
            <article>
              <h2>Phone</h2>
              <p>+91 98765 43210</p>
            </article>
            <article>
              <h2>Email</h2>
              <p>info@greenvalley.edu</p>
            </article>
            <article>
              <h2>Office Hours</h2>
              <p>Monday to Friday, 9:00 AM to 3:00 PM</p>
            </article>
          </div>
        </section>
      )}

      <footer>
        <strong>Green Valley School</strong>
        <span>Education Is Valuable</span>
      </footer>
    </main>
  )
}

export default App