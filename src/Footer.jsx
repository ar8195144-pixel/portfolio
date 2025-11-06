export default function Footer() {
  return (
    <footer className="py-10 text-center border-t border-gray-200 dark:border-gray-700">
      <div className="space-x-4 mb-4">
        <a href="#" className="text-2xl hover:text-blue-500">
          <i className="fab fa-github"></i>
        </a>
        <a
          href="https://www.linkedin.com/in/aisha-rao-858497387"
          target="_blank"
          rel="noreferrer"
          className="text-2xl hover:text-blue-500"
        >
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="#" className="text-2xl hover:text-blue-500">
          <i className="fab fa-twitter"></i>
        </a>
      </div>
      <p className="text-gray-600 dark:text-gray-400">
        © 2025 Ayesha. All rights reserved.
      </p>
    </footer>
  );
}
