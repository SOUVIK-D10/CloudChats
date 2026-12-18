import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-between overflow-hidden relative p-6 md:p-12"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      >
        <source src="./landingvideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* Top Nav Bar */}
      <nav className="w-full max-w-6xl flex justify-between items-center z-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 shadow-xl">
        <h1 className="text-white text-xl font-bold tracking-wide [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]">
          CloudChat
        </h1>
        <div className="flex gap-4">
          <Link 
            to="/auth" 
            className="px-5 py-2 rounded-full  bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm backdrop-blur-sm transition border border-white/20"
          >
            Sign In
          </Link>
          <Link 
            to="/dashboard" 
            className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition shadow-lg"
          >
            Open App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center text-center max-w-2xl z-10 my-auto">
        <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]">
            Where conversation <br /> flows naturally.
          </h2>
          <p className="text-gray-200 text-sm md:text-base mb-8 font-medium [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]">
            A minimalist, casual space built for real connections. No clutter, no corporate noise—just smooth, real-time messaging with your inner circle.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              to="/dashboard" 
              className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-xl transition transform hover:-translate-y-0.5"
            >
              Launch Dashboard
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl text-center text-xs text-white/70 z-10 [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]">
        &copy; {new Date().getFullYear()} CloudChat. Built for casual connections.
      </footer>
    </div>
  );
};

export default LandingPage;