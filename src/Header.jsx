// // import React from "react";

// // export default function Header({ darkMode, setDarkMode }) {
// //   return (
// //     <header className="fixed w-full top-0 left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm z-50">
// //       <div className="container mx-auto px-6 py-4 flex justify-between items-center">
// //         <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
// //           Ayesha
// //         </h1>
// //         <nav className="hidden md:flex space-x-6">
// //           <a href="#home" className="hover:text-blue-500">
// //             Home
// //           </a>
// //           <a href="#about" className="hover:text-blue-500">
// //             About
// //           </a>
// //           <a href="#projects" className="hover:text-blue-500">
// //             Projects
// //           </a>
// //           <a href="#contact" className="hover:text-blue-500">
// //             Contact
// //           </a>
// //           <a
// //             href="https://www.linkedin.com/in/your-linkedin/"
// //             target="_blank"
// //             rel="noreferrer"
// //             className="hover:text-blue-500"
// //           >
// //             LinkedIn
// //           </a>
// //         </nav>
// //         <button
// //           onClick={() => setDarkMode(!darkMode)}
// //           className="text-xl focus:outline-none"
// //         >
// //           {darkMode ? "☀️" : "🌙"}
// //         </button>
// //       </div>
// //     </header>
// //   );
// // }

// import React from "react";

// export default function Header({ darkMode, setDarkMode }) {
//   return (
//     <header className="fixed w-full top-0 left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm z-50">
//       <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//           Ayesha
//         </h1>

//         {/* Navigation Links - Right aligned */}
//         <nav className="hidden md:flex ml-auto space-x-6">
//           <a href="#home" className="hover:text-blue-500">
//             Home
//           </a>
//           <a href="#about" className="hover:text-blue-500">
//             About
//           </a>
//           <a href="#projects" className="hover:text-blue-500">
//             Projects
//           </a>
//           <a href="#contact" className="hover:text-blue-500">
//             Contact
//           </a>
//           <a
//             href="https://www.linkedin.com/in/your-linkedin/"
//             target="_blank"
//             rel="noreferrer"
//             className="hover:text-blue-500"
//           >
//             LinkedIn
//           </a>
//         </nav>

//         {/* Dark Mode Toggle */}
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="text-xl focus:outline-none ml-4"
//         >
//           {darkMode ? "☀️" : "🌙"}
//         </button>
//       </div>
//     </header>
//   );
// }

import React from "react";

export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="fixed w-full top-0 left-0 bg-gray-800/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm z-50">
      <div className="container mx-auto px-6 py-4 flex items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Ayesha
        </h1>

        {/* Navigation Links */}
        <nav className="hidden md:flex ml-auto space-x-6">
          <a href="#home" className="text-white hover:text-blue-400 transition">
            Home
          </a>
          <a
            href="#about"
            className="text-white hover:text-blue-400 transition"
          >
            About
          </a>
          <a
            href="#projects"
            className="text-white hover:text-blue-400 transition"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-white hover:text-blue-400 transition"
          >
            Contact
          </a>
          <a
            href="https://www.linkedin.com/in/your-linkedin/"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
        </nav>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-xl focus:outline-none ml-4 text-white"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </header>
  );
}
