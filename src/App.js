import React from 'react';
import './App.css';


function App() {
  return (
    <div className="font-sans bg-black text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="bg-black text-white px-6 py-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="text-3xl font-bold tracking-wide">Animesh</a>
          <ul className="hidden md:flex space-x-8 text-lg">
            {['About', 'Education', 'Skills', 'Projects', 'Resume', 'Contact'].map(section => (
              <li key={section}>
                <a href={`#${section.toLowerCase()}`} className="hover:text-blue-500 transition duration-300">
                  {section}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>


      {/* About Section */}
      <section id="about" className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-lg leading-relaxed">
            I'm a passionate developer with expertise in full-stack development, machine learning, and AI research.
            I enjoy building practical tech solutions that create real-world impact.
          </p>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl text-center font-bold mb-12">Education</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Post-Grad</h3>
              <p>M.C.A (Data Science)</p>
              <p>Sri Balaji University Pune</p>
              <p>CGPA: 8.125</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Grad</h3>
              <p>B.Sc Computer Science</p>
              <p>Ewing Christian College, UoA</p>
              <p>CGPA: 6.09</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Intermediate</h3>
              <p>Little Flower House, Kakarmatta</p>
              <p>Percentage: 76.8%</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">High School</h3>
              <p>Sunbeam English School, Bhagwanpur</p>
              <p>Percentage: 80.4%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl text-center font-bold mb-12">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Languages</h3>
              <p>Python, JavaScript, Java, SQL</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Frameworks & Tools</h3>
              <p>React, Streamlit, Django, Node.js, Bootstrap</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Data & Cloud</h3>
              <p>Machine Learning, AWS, Power BI, MySQL</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl text-center font-bold mb-12">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">Urban City Analytics</h3>
              <p className="mb-4">Real time predictive modeling using various data of a city which are required to bult a sustainable city.</p>
              <a
  href="https://github.com/Animesh-UI/MedChain"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:underline relative z-10"
>
  View Project
</a>
            </div>
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">MedChain</h3>
              <p className="mb-4">Medical supply chain integrity platform with Streamlit and AWS integration.</p>
              <a
  href="https://github.com/Animesh-UI/MedChain"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:underline relative z-10"
>
  View Project
</a>
            </div>
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">Hospital Management System</h3>
              <p className="mb-4">It is a software platform for a hospital management like adding,updating,deleting and various aspects of diagnosis of patient.</p>
<a
  href="https://github.com/Animesh-UI/MedChain"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:underline relative z-10"
>
  View Project
</a>
            </div>
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">Shiva: Virtual Assistant</h3>
              <p className="mb-4">Used python for making voice assistant, It can open youtube,make jokes, play music etc.</p>
             <a
  href="https://github.com/Animesh-UI/MedChain"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:underline relative z-10"
>
  View Project
</a>


            </div>
            
          </div>
          
        </div>
        
      </section>
      {/* Certifications Section */}
<section id="certifications" className="py-16 bg-gray-900">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-4xl text-center font-bold mb-12 text-cyan-400">Certifications</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="bg-gray-800 border border-cyan-600 rounded-lg p-6 shadow-md hover:shadow-cyan-500/40 transition duration-300">
        <h3 className="text-xl font-semibold mb-2">Quantum Computing and Quantum ML (4-weeks)</h3>
        <p className="text-sm text-gray-400">IIT Roorkee and C-DAC</p>
      </div>
      <div className="bg-gray-800 border border-cyan-600 rounded-lg p-6 shadow-md hover:shadow-cyan-500/40 transition duration-300">
        <h3 className="text-xl font-semibold mb-2">Product Matters: Product Management (4-weeks)</h3>
        <p className="text-sm text-gray-400">IIT Guwahati</p>
      </div>
      <div className="bg-gray-800 border border-cyan-600 rounded-lg p-6 shadow-md hover:shadow-cyan-500/40 transition duration-300">
        <h3 className="text-xl font-semibold mb-2">Forward Program (3 months)</h3>
        <p className="text-sm text-gray-400">Mackinsey and Company</p>
      </div>
      <div className="bg-gray-800 border border-cyan-600 rounded-lg p-6 shadow-md hover:shadow-cyan-500/40 transition duration-300">
        <h3 className="text-xl font-semibold mb-2">IBM AI Prompting (2-weeks)</h3>
        <p className="text-sm text-gray-400">IBM Skillsbuild</p>
      </div>
      <div className="bg-gray-800 border border-cyan-600 rounded-lg p-6 shadow-md hover:shadow-cyan-500/40 transition duration-300">
        <h3 className="text-xl font-semibold mb-2">R programming fundaments</h3>
        <p className="text-sm text-gray-400">Infosys Spiringboard</p>
      </div>
      <div className="bg-gray-800 border border-cyan-600 rounded-lg p-6 shadow-md hover:shadow-cyan-500/40 transition duration-300">
        <h3 className="text-xl font-semibold mb-2">AI and Technologies</h3>
        <p className="text-sm text-gray-400">ASWebWorks LLP</p>
      </div>
    </div>
  </div>
</section>

          </div>
  );
}

export default App;
