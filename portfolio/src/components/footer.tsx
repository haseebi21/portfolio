import { Github, Facebook, Instagram, Music } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white text-center p-6 mt-10">
      <div className="max-w-6xl mx-auto space-y-4">
        <p className="text-lg font-semibold">Connect with me</p>

        <div className="flex justify-center gap-6">
          {/* GitHub */}
          <a
            href="https://github.com/haseebi21"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition"
            title="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>

          {/* TikTok */}
          <a
            href="http://www.tiktok.com/@haseebahmed5125"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition"
            title="TikTok"
          >
            <Music className="w-6 h-6" />
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/share/1B4j51FHom/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition"
            title="Facebook"
          >
            <Facebook className="w-6 h-6" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/haseebahmed2876?igsh=M3c4czB3YmZ1MzVx"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition"
            title="Instagram"
          >
            <Instagram className="w-6 h-6" />
          </a>
        </div>

        <p className="text-sm mt-4">
          © {new Date().getFullYear()} Haseeb Ahmed | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
