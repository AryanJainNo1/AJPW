import React, { useState } from "react";
import "./App.css";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post(`${API}/contact`, formData);
      setSubmitStatus({ type: 'success', message: 'Message sent successfully!' });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold">Aryan Jain</div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
              <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-blue-400">Aryan Jain</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-300 mb-8">
            Web Developer, AI Innovator & Builder
          </h2>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Turning ideas into intelligent solutions with Python, AI, and full-stack development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition-colors">
              View My Work
            </a>
            <a href="#contact" className="border border-blue-600 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Hire Me
            </a>
            <a href="#" className="text-gray-400 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Professional Photo */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwwfHx8fDE3NTgzNDQxOTJ8MA&ixlib=rb-4.1.0&q=85"
                  alt="Aryan Jain - Professional Photo"
                  className="w-64 h-64 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 to-transparent"></div>
              </div>
            </div>
            
            {/* Content */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                  I'm a web developer and programmer with a passion for building AI-powered tools and innovative software. 
                  From leading IT at JPGS to developing projects like SanjeevaniGPT and ZenOS, I enjoy solving real-world 
                  problems with technology.
                </p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  My journey in technology spans from system-level programming to cutting-edge AI applications. 
                  I believe in creating solutions that not only work but make a meaningful impact on people's lives.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-900/30 p-6 rounded-lg border border-blue-800">
                  <h3 className="text-lg font-semibold mb-2 text-blue-400">Fun Fact</h3>
                  <p className="text-gray-300">
                    When I'm not coding, I love writing fantasy stories and exploring the world of dragons 🐉 - 
                    it fuels my creativity and helps me think outside the box when solving technical challenges!
                  </p>
                </div>
                
                <div className="bg-gray-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Projects Completed</span>
                      <span className="text-blue-400 font-semibold">50+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Years of Experience</span>
                      <span className="text-blue-400 font-semibold">5+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Technologies Mastered</span>
                      <span className="text-blue-400 font-semibold">20+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* SanjeevaniGPT */}
            <div className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1757310998648-f8aaa5572e8e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxBSSUyMGNoYXRib3QlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzU4Mzk0MTY4fDA&ixlib=rb-4.1.0&q=85"
                alt="SanjeevaniGPT"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">SanjeevaniGPT</h3>
                <p className="text-gray-300 mb-4">
                  AI chatbot for emotional wellness that provides empathetic support and mental health guidance 
                  using advanced natural language processing.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Python', 'TensorFlow', 'NLP', 'FastAPI', 'React'].map(tech => (
                    <span key={tech} className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  Helping users process emotions and find mental wellness support through intelligent conversations.
                </p>
              </div>
            </div>

            {/* AegisWealth */}
            <div className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXNoYm9hcmR8ZW58MHx8fHwxNzU4Mzk0MTgwfDA&ixlib=rb-4.1.0&q=85"
                alt="AegisWealth"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">AegisWealth</h3>
                <p className="text-gray-300 mb-4">
                  Comprehensive Asset & Will Management platform that revolutionizes how individuals and families 
                  manage their financial legacy with smart automation and intuitive design.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Python', 'Django', 'PostgreSQL', 'React', 'D3.js'].map(tech => (
                    <span key={tech} className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  Revolutionizing estate planning and asset management for families and individuals.
                </p>
              </div>
            </div>

            {/* ZenOS */}
            <div className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1634544333207-7c5e5fc748d9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxMaW51eCUyMGRlc2t0b3B8ZW58MHx8fHwxNzU4Mzk0MTg1fDA&ixlib=rb-4.1.0&q=85"
                alt="ZenOS"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">ZenOS</h3>
                <p className="text-gray-300 mb-4">
                  Custom Linux distribution built from scratch, designed for daily use by developers with 
                  optimized performance and user experience.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['C', 'Assembly', 'Linux Kernel', 'Shell Scripting', 'System Programming'].map(tech => (
                    <span key={tech} className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  Creating a developer-focused OS that enhances productivity and system understanding.
                </p>
              </div>
            </div>

            {/* AI Agent - Espindo Tours */}
            <div className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1755286218783-5b8334109336?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzU4Mzk0MTkxfDA&ixlib=rb-4.1.0&q=85"
                alt="AI Agent - Espindo Tours"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">AI Agent - Espindo Tours</h3>
                <p className="text-gray-300 mb-4">
                  Intelligent booking assistant that automates travel bookings and provides customer support 
                  in Hindi and English for tour operators.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Python', 'OpenAI API', 'FastAPI', 'MongoDB', 'React'].map(tech => (
                    <span key={tech} className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  Transforming how travel agencies handle customer queries and bookings with AI automation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Skills & Technologies</h2>
          <div className="grid md:grid-cols-4 gap-8">
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Programming & AI</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'TensorFlow', 'NLP', 'GPT Fine-tuning', 'Machine Learning', 'Deep Learning'].map(skill => (
                  <span key={skill} className="bg-blue-900/30 text-blue-400 px-2 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-green-400">Web Development</h3>
              <div className="flex flex-wrap gap-2">
                {['HTML5', 'CSS3', 'JavaScript', 'React', 'Django', 'FastAPI', 'Node.js'].map(skill => (
                  <span key={skill} className="bg-green-900/30 text-green-400 px-2 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">System Development</h3>
              <div className="flex flex-wrap gap-2">
                {['Linux', 'Shell Scripting', 'OS Fundamentals', 'C', 'Assembly', 'System Programming'].map(skill => (
                  <span key={skill} className="bg-purple-900/30 text-purple-400 px-2 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-orange-400">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Docker', 'MongoDB', 'PostgreSQL', 'Figma', 'VSCode', 'AWS'].map(skill => (
                  <span key={skill} className="bg-orange-900/30 text-orange-400 px-2 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Experience & Leadership</h2>
          <div className="space-y-8">
            
            <div className="bg-gray-800 p-8 rounded-lg border-l-4 border-blue-500">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-blue-400">Creator & Founder</h3>
                  <h4 className="text-lg font-semibold">Sanjeevani (SanjeevaniGPT)</h4>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Founded and developed Sanjeevani, an AI-powered emotional wellness chatbot that provides empathetic 
                support and mental health guidance. Led the entire product development from concept to deployment.
              </p>
              <ul className="text-gray-400 space-y-1 text-sm">
                <li>• Conceptualized and built AI chatbot for emotional wellness from scratch</li>
                <li>• Implemented advanced NLP models for empathetic conversation</li>
                <li>• Successfully launched product helping users with mental wellness</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg border-l-4 border-green-500">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-green-400">Creator & Founder</h3>
                  <h4 className="text-lg font-semibold">AegisWealth</h4>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Created and developed AegisWealth, a comprehensive Asset & Will Management platform that revolutionizes 
                how individuals and families manage their financial legacy.
              </p>
              <ul className="text-gray-400 space-y-1 text-sm">
                <li>• Architected complete asset and will management system from scratch</li>
                <li>• Developed intelligent automation for estate planning workflows</li>
                <li>• Launched platform serving families and financial advisors</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg border-l-4 border-purple-500">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-purple-400">Ex-IT Head</h3>
                  <h4 className="text-lg font-semibold">JPGS</h4>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Led the IT department, implementing cutting-edge technology solutions and driving digital 
                transformation initiatives. Managed a team of developers and oversaw critical infrastructure projects.
              </p>
              <ul className="text-gray-400 space-y-1 text-sm">
                <li>• Spearheaded digital transformation projects</li>
                <li>• Managed cross-functional technical teams</li>
                <li>• Improved system efficiency and reliability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What People Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <p className="text-gray-300 mb-4 italic">
                "Aryan built an AI system that transformed how our travel agency handles customer queries. 
                His technical expertise and innovative approach exceeded our expectations."
              </p>
              <div className="border-t border-gray-700 pt-4">
                <p className="font-semibold">Client, Espindo Tour & Travels</p>
                <p className="text-sm text-gray-400">Travel Agency Owner</p>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <p className="text-gray-300 mb-4 italic">
                "Working with Aryan on our financial management system was exceptional. His attention to detail 
                and ability to understand complex requirements made all the difference."
              </p>
              <div className="border-t border-gray-700 pt-4">
                <p className="font-semibold">WealthAegis User</p>
                <p className="text-sm text-gray-400">Financial Advisor</p>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <p className="text-gray-300 mb-4 italic">
                "Aryan's leadership in our IT department was transformational. His vision for technology 
                integration helped modernize our entire infrastructure."
              </p>
              <div className="border-t border-gray-700 pt-4">
                <p className="font-semibold">JPGS Team Member</p>
                <p className="text-sm text-gray-400">Former Colleague</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Build Something Amazing Together</h2>
            <p className="text-gray-300">Ready to turn your ideas into reality? Let's connect and discuss your next project.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold mb-8">Get In Touch</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-blue-400 mb-2">Email</h4>
                  <p className="text-gray-300">emailaryanjain@gmail.com</p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-400 mb-2">LinkedIn</h4>
                  <p className="text-gray-300">linkedin.com/in/aryanjain</p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-400 mb-2">GitHub</h4>
                  <p className="text-gray-300">github.com/AryanJainNo1</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="Project inquiry"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {submitStatus && (
                  <div className={`p-4 rounded-lg ${
                    submitStatus.type === 'success' 
                      ? 'bg-green-900/30 border border-green-800 text-green-400' 
                      : 'bg-red-900/30 border border-red-800 text-red-400'
                  }`}>
                    {submitStatus.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 text-gray-400">
            <img 
              src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
              alt="Emergent" 
              className="w-6 h-6 rounded"
            />
            <span>Made with</span>
            <a 
              href="https://app.emergent.sh/?utm_source=emergent-badge" 
              className="text-blue-400 hover:text-blue-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Emergent
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;