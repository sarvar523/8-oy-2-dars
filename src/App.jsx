import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <header className="navbar">
        <div className="nav-left">
         
          <span className="brand">Nexcent</span>
        </div>

        <nav className="nav-center">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Community</a>
          <a href="#">Blog</a>
          <a href="#">Pricing</a>
        </nav>

        <div className="nav-right">
          <button className="btn-register">Register Now</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-left">
          <h1 className="hero-title">
            Lessons and insights
            <br />
            <span className="accent">from 8 years</span>
          </h1>
          <p className="hero-sub">
            Where to grow your business as a photographer: site or social media?
          </p>
          <button className="btn-primary">Register</button>
        </div>

        <div className="hero-right">
          <img
            src="./2.png"
            alt="illustration"
            className="hero-image"
          />
        </div>
      </section>

      <section className="clients">
        <h3 className="clients-title">Our Clients</h3>
        <p className="clients-sub">We have been working with some Fortune 500+ clients</p>
        <div className="clients-row">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <img
              key={num}
              src={"./3.png"}
              alt={`client-${num}`}
              className="client-logo"
            />
          ))}
        </div>
      </section>

      
      <section className="manage">
        <h2 className="manage-title">Manage your entire community in a single system</h2>
        <p className="manage-sub">Who is Nexcent suitable for?</p>

        <div className="card-grid">
          {[
            {
              title: 'Membership Organisations',
              text: 'Our membership management software provides automation of renewals, payments and communication.',
              icon: "./10.png",
            },
            {
              title: 'National Associations',
              text: 'Scale national membership operations with a single dashboard and secure record keeping.',
              icon: "./11.png",
            },
            {
              title: 'Clubs And Groups',
              text: 'Simple tools for small clubs: event management, invoicing and member lists.',
              icon: "./12.png",
            },
          ].map((card, index) => (
            <div className="card" key={index}>
              <img src={card.icon} alt="" className="card-icon" />
              <h4 className="card-title">{card.title}</h4>
              <p className="card-text">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

  
      <section className="learn-more">
        <div className="learn-left">
          <img
            src="./13.png"
            alt="illustration"
            className="learn-image"
          />
        </div>

        <div className="learn-right">
          <h2 className="learn-title">
            The unseen of spending three years at <span className="accent">Pixelgrade</span>
          </h2>
          <p className="learn-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius
            fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet
            risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
          </p>
          <button className="btn-learn">Learn More</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Nexcent — All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
