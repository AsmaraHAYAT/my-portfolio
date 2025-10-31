export default function Contact() {
  return (
    <div className="text-center py-16 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Contact Me</h1>
      <p className="text-gray-600 max-w-2xl mx-auto mb-6">
        I’d love to hear from you! Feel free to reach out via email or social media.
      </p>

      <form className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md border">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg px-4 py-2 mb-4"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg px-4 py-2 mb-4"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg px-4 py-2 mb-4"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
