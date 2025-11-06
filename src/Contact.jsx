export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gray-100 dark:bg-gray-800 text-center px-6"
    >
      <h2 className="text-3xl font-bold mb-8">
        Get in <span className="text-blue-500">Touch</span>
      </h2>
      <form
        className="max-w-lg mx-auto space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Thanks for your message!");
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          required
          className="w-full p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          className="w-full p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          required
          className="w-full p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition w-full"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
