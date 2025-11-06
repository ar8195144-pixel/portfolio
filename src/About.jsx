export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gray-100 dark:bg-gray-800 text-center px-6"
    >
      <h2 className="text-3xl font-bold mb-8">
        About <span className="text-blue-500">Me</span>
      </h2>
      <div className="max-w-3xl mx-auto">
        <img
          src="src/assets/ayeshu.jpeg"
          alt="Ayesha"
          className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg object-cover"
        />
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          I’m a frontend developer with a focus on building fast, accessible,
          and visually engaging websites. My stack includes React, Tailwind CSS,
          and modern JavaScript.
        </p>
      </div>
    </section>
  );
}
