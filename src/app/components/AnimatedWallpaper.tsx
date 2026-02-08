"use client";

export default function AnimatedWallpaper() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-indigo-700 via-purple-700 to-pink-600" />

      {/* Galaxy / abstract image overlay */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986"
          alt="Galaxy background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating colored blobs */}
      <div className="absolute w-150 h-150 bg-cyan-400/30 rounded-full blur-3xl -top-50 -left-50 animate-pulse" />
      <div className="absolute w-125 h-125 bg-pink-400/30 rounded-full blur-3xl -bottom-50 -right-50 animate-ping" />
    </div>
  );
}
