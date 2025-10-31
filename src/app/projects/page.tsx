export default function Projects() {
  return (
    <div className="text-center py-16 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">My Projects</h1>
      <p className="text-gray-600 max-w-2xl mx-auto mb-6">
        Here are some of my favorite projects that highlight my skills in web design and development.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">Daily Habit Tracker</h2>
          <p className="text-gray-600 text-sm">A Next.js app to help users build positive daily habits.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">BookNook</h2>
          <p className="text-gray-600 text-sm">A reading log web app for book lovers.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">TravelMate</h2>
          <p className="text-gray-600 text-sm">A travel planner for discovering and managing trips.</p>
        </div>
      </div>
    </div>
  );
}
