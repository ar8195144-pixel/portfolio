// import { useState, useEffect } from "react";

// export default function App() {
//   const [darkMode, setDarkMode] = useState(() => {
//     if (localStorage.theme === "dark") return true;
//     if (!("theme" in localStorage))
//       return window.matchMedia("(prefers-color-scheme: dark)").matches;
//     return false;
//   });

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//       localStorage.theme = "dark";
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.theme = "light";
//     }
//   }, [darkMode]);

//   return (
//     <div className="font-sans bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//       {/* ===== Header ===== */}
//       <header className="fixed w-full top-0 left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm z-50">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//             Ayesha
//           </h1>
//           <nav className="hidden md:flex space-x-6">
//             <a href="#home" className="hover:text-blue-500">
//               Home
//             </a>
//             <a href="#about" className="hover:text-blue-500">
//               About
//             </a>
//             <a href="#projects" className="hover:text-blue-500">
//               Projects
//             </a>
//             <a href="#contact" className="hover:text-blue-500">
//               Contact
//             </a>
//           </nav>
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="text-xl focus:outline-none"
//           >
//             {darkMode ? "☀️" : "🌙"}
//           </button>
//         </div>
//       </header>

//       {/* ===== Hero ===== */}
//       <section
//         id="home"
//         className="min-h-screen flex flex-col justify-center items-center text-center px-6"
//       >
//         <h2 className="text-4xl md:text-6xl font-bold mb-4">
//           Hi, I'm <span className="text-blue-500">Ayesha</span>
//         </h2>
//         <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-2xl">
//           A passionate Frontend Developer who loves creating beautiful,
//           responsive, and modern web experiences using React, Tailwind, and
//           JavaScript.
//         </p>
//         <a
//           href="#projects"
//           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
//         >
//           View My Work
//         </a>
//       </section>

//       {/* ===== About ===== */}
//       <section
//         id="about"
//         className="py-20 bg-gray-100 dark:bg-gray-800 text-center px-6"
//       >
//         <h2 className="text-3xl font-bold mb-8">
//           About <span className="text-blue-500">Me</span>
//         </h2>
//         <div className="max-w-3xl mx-auto">
//           <img
//             src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=400&q=80"
//             alt="Ayesha"
//             className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg object-cover"
//           />
//           <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
//             I’m a frontend developer with a focus on building fast, accessible,
//             and visually engaging websites. I enjoy turning complex problems
//             into simple, elegant solutions. My stack includes React, Tailwind
//             CSS, and modern JavaScript.
//           </p>
//         </div>
//       </section>

//       {/* ===== Projects ===== */}
//       <section id="projects" className="py-20 px-6">
//         <h2 className="text-3xl font-bold mb-12 text-center">
//           My <span className="text-blue-500">Projects</span>
//         </h2>
//         <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//           {[
//             {
//               title: "Portfolio Website",
//               desc: "A modern personal portfolio built with React & Tailwind.",
//               img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
//             },
//             {
//               title: "Todo App",
//               desc: "A sleek todo app with persistent storage and animations.",
//               img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
//             },
//             {
//               title: "Weather Dashboard",
//               desc: "Real-time weather app using live API data.",
//               img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
//             },
//           ].map((project, i) => (
//             <div
//               key={i}
//               className="bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
//             >
//               <img
//                 src={project.img}
//                 alt={project.title}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-6 text-left">
//                 <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
//                 <p className="text-gray-600 dark:text-gray-400 mb-4">
//                   {project.desc}
//                 </p>
//                 <a
//                   href="#"
//                   className="text-blue-600 hover:underline font-medium"
//                 >
//                   View Project →
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ===== Contact ===== */}
//       <section
//         id="contact"
//         className="py-20 bg-gray-100 dark:bg-gray-800 text-center px-6"
//       >
//         <h2 className="text-3xl font-bold mb-8">
//           Get in <span className="text-blue-500">Touch</span>
//         </h2>
//         <form
//           className="max-w-lg mx-auto space-y-4"
//           onSubmit={(e) => {
//             e.preventDefault();
//             alert("Thanks for your message!");
//           }}
//         >
//           <input
//             type="text"
//             placeholder="Your Name"
//             required
//             className="w-full p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             required
//             className="w-full p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <textarea
//             placeholder="Your Message"
//             rows="5"
//             required
//             className="w-full p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           ></textarea>
//           <button
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition w-full"
//           >
//             Send Message
//           </button>
//         </form>
//       </section>

//       {/* ===== Footer ===== */}
//       <footer className="py-10 text-center border-t border-gray-200 dark:border-gray-700">
//         <div className="space-x-4 mb-4">
//           <a href="#" className="text-2xl hover:text-blue-500">
//             <i className="fab fa-github"></i>
//           </a>
//           <a href="#" className="text-2xl hover:text-blue-500">
//             <i className="fab fa-linkedin"></i>
//           </a>
//           <a href="#" className="text-2xl hover:text-blue-500">
//             <i className="fab fa-twitter"></i>
//           </a>
//         </div>
//         <p className="text-gray-600 dark:text-gray-400">
//           © 2025 Ayesha. All rights reserved.
//         </p>
//       </footer>
//     </div>
//   );
// }

// App.jsx
import { useState, useEffect } from "react";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    setDarkMode(saved === "dark" || (!saved && prefersDark));
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
