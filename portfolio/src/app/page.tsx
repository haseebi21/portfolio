export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-4xl font-bold text-blue-600">Welcome to My Portfolio</h1>
      <p className="text-lg text-gray-700">
        I'm a passionate developer building modern, responsive, and fast web apps with Next.js 15 & Tailwind CSS.
      </p>
      <img
        src="haseeb.pic.jpg"
        alt="Coding illustration"
        className="mx-auto rounded-2xl shadow-lg w-full max-w-xl"
      />
    </div>
  );
}
