import { useContext } from 'react';
import ToggleContext from '../../context/ToggleContext';
import './index.css';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
    const { mode } = useContext(ToggleContext);

    return (
        <section className={mode ? 'contact-section light-contact' : 'contact-section dark-contact'}>
            <div className="contact-container">
                <h1 className="contact-heading">Get In Touch</h1>
                <p className="contact-subtext">Have a project in mind or just want to say hi? Feel free to reach out!</p>

                <div className="contact-content">
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="Your Email" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows={5} placeholder="Your Message"></textarea>
                        </div>
                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>

                    <div className="contact-info">
                        <div className="info-item">
                            <FaEnvelope className="info-icon" />
                            <span>vedamanaswini@example.com</span>
                        </div>
                        <div className="social-links">
                            <a href="#" className="social-link"><FaGithub /></a>
                            <a href="#" className="social-link"><FaLinkedin /></a>
                            <a href="#" className="social-link"><FaTwitter /></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
