// export default function Hero() {
//   return (
//     <section
//       id="home"
//       className="min-h-screen flex flex-col justify-center items-center text-center px-6"
//     >
//       <h2 className="text-4xl md:text-6xl font-bold mb-4">
//         Hi, I'm <span className="text-blue-500">Ayesha</span>
//       </h2>
//       <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-2xl">
//         Hey there! I’m Ayesha Rao, a passionate Frontend Developerwho loves
//         turning creative ideas into smooth, functional, and visually stunning
//         web experiences. I specialize in building responsive, user-friendly
//         interfaces using modern web technologies like React, Tailwind CSS, and
//         JavaScript. I’m all about clean code, pixel-perfect design, and creating
//         digital products that feel effortless to use. When I’m not deep in code,
//         you’ll probably find me exploring new design trends, tweaking UI
//         animations, or learning something new to level up my craft
//       </p>
//       <a
//         href="#projects"
//         className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
//       >
//         View My Work
//       </a>
//     </section>
//   );
// }

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-12 lg:px-24
                 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
    >
      <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Hi, I'm <span className="text-blue-500">Ayesha</span>
      </h2>
      <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl leading-relaxed">
        Hey there! I’m Ayesha Rao, a passionate Frontend Developer who loves
        turning creative ideas into smooth, functional, and visually stunning
        web experiences. I specialize in building responsive, user-friendly
        interfaces using modern web technologies like React, Tailwind CSS, and
        JavaScript. I’m all about clean code, pixel-perfect design, and creating
        digital products that feel effortless to use. When I’m not deep in code,
        you’ll probably find me exploring new design trends, tweaking UI
        animations, or learning something new to level up my craft.
      </p>
      <a
        href="#projects"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        View My Work
      </a>
    </section>
  );
}
