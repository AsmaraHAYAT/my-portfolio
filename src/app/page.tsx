import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      {/* Profile Image */}
      <Image
        src="/profile.jpg"
        alt="Asmara Profile"
        width={180}
        height={180}
        priority
        className="rounded-full border-4 border-blue-500 shadow-lg w-40 h-40 object-cover"
      />

      {/* Name */}
      <h1 className="text-3xl font-bold text-gray-800 mt-6">Asmara</h1>

      {/* Short Bio */}
      <p className="text-gray-600 max-w-md mt-3">
        I’m a passionate Front-End Developer who loves creating modern, user-friendly,
        and visually appealing websites using
        <span className="font-semibold text-blue-600"> Next.js</span> and
        <span className="font-semibold text-pink-500"> TailwindCSS</span>.
      </p>

      {/* Button */}
      <a
        href="/projects"
        className="mt-6 inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
      >
        View My Projects
      </a>
    </div>
  );
}
