import myPhoto from "./assets/myphoto3.jpg";

export default function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-10 py-6 bg-gray-900/70 backdrop-blur z-50">
        <h1 className="text-2xl font-bold text-teal-400">Vishwajeet</h1>
        <ul className="flex gap-6">
          <li><a href="#home" className="hover:text-teal-400">Home</a></li>
          <li><a href="#about" className="hover:text-teal-400">About</a></li>
          <li><a href="#projects" className="hover:text-teal-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-teal-400">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="flex-1 space-y-6">
          <h2 className="text-5xl font-extrabold leading-tight">
            Hi, I'm <span className="text-teal-400">Vishwajeet Singh Chouhan</span> 👋
          </h2>
          <p className="text-lg text-gray-300">
            A passionate <span className="text-teal-400">Frontend Developer</span> exploring Full-Stack Development. I love building modern, responsive, and scalable web applications.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="px-6 py-3 bg-teal-500 rounded-lg font-semibold hover:bg-teal-600 transition">View Projects</a>
            <a href="#contact" className="px-6 py-3 border border-teal-400 rounded-lg font-semibold hover:bg-teal-400 hover:text-black transition">Contact Me</a>
          </div>
        </div>
        <div className="flex-1 flex justify-center mt-10 md:mt-0">
          <img
            src={myPhoto}
            alt="profile"
            className="w-72 h-72 rounded-full border-4 border-teal-400 shadow-xl"
          />
        </div>
      </section>

      <section id="about" className="py-20 bg-gray-800">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="text-gray-300 mb-8">
            I am a developer who loves turning ideas into reality using clean and efficient code. My journey started with <span className="text-teal-400">C++</span>, and now I’m diving deep into <span className="text-teal-400">Full-Stack Development</span>.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-teal-500/30 transition">
              <h4 className="text-xl font-semibold mb-3">Frontend</h4>
              <p className="text-gray-400">React, Tailwind CSS, JavaScript</p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-teal-500/30 transition">
              <h4 className="text-xl font-semibold mb-3">Backend</h4>
              <p className="text-gray-400">Node.js, Express, APIs</p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-teal-500/30 transition">
              <h4 className="text-xl font-semibold mb-3">Other</h4>
              <p className="text-gray-400">Git, C++, Problem Solving</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-10 text-center">Projects</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 hover:shadow-teal-500/40 transition"
              >
                <img
                  src={`https://picsum.photos/400/250?random=${i}`}
                  alt={`project-${i}`}
                  className="rounded-lg mb-4"
                />
                <h4 className="text-xl font-semibold mb-2">Project {i}</h4>
                <p className="text-gray-400 mb-4">
                  A short description of the project. Built with React, Tailwind, and more.
                </p>
                <button className="px-4 py-2 bg-teal-500 rounded hover:bg-teal-600 transition">View Demo</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">Contact Me</h3>
          <p className="text-gray-300 mb-8">Have a project in mind? Let’s build something amazing together 🚀</p>
          <form className="grid gap-4 max-w-lg mx-auto">
            <input type="text" placeholder="Your Name" className="px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-teal-400 outline-none" />
            <input type="email" placeholder="Your Email" className="px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-teal-400 outline-none" />
            <textarea placeholder="Your Message" rows="4" className="px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-teal-400 outline-none" />
            <button className="px-6 py-3 bg-teal-500 rounded-lg font-semibold hover:bg-teal-600 transition">Send Message</button>
          </form>

          <div className="mt-10 flex justify-center gap-6">
            <a href="https://www.linkedin.com/in/vishwajeetsingh-chouhan-139746313" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-white transition text-lg font-semibold">LinkedIn</a>
            <a href="https://github.com/vishwajeetsingh825" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition text-lg font-semibold">GitHub</a>
          </div>

          <div className="mt-6 text-gray-300">
            Email: <a href="mailto:vishwajeetsingh00@gmail.com" className="text-teal-400 hover:underline">vishwajeetsingh00@gmail.com</a>
          </div>
        </div>
      </section>

      <footer className="text-center py-6 text-gray-400 border-t border-gray-700">
        © {new Date().getFullYear()} Vishwajeet Singh Chouhan. All rights reserved.
      </footer>
    </div>
  );
}

