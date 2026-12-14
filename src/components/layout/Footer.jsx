import Logo from "../ui/Logo";

export default function Footer() {

    return (
       <footer className="w-full bg-[#060607] text-white border-t border-white/15">

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-6 py-10 sm:py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9
                        md:grid-cols-[2fr_1fr_1fr] md:gap-10 lg:gap-16">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div>
                <h2 className="text-xl font-bold">
                    <Logo className="size-30"/>
                </h2>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Building digital experiences through code,
              creativity, and continuous learning.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold">Navigation</h3>

            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#project" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold">Connect</h3>

            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <a href="https://github.com/raflijf" target="_blank"
                  rel="noopener noreferrer" className="hover:text-white transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/_ravvly?hvrq=a2RkaGF2ODdtODY5" target="_blank"
                  rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/share/156iC6LSR48/" target="_blank"
                  rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/rafli-juliansyah-f-82b845313?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank"
                  rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:raflijf7@example.com"
                  className="hover:text-white transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/15 mt-9 sm:mt-12 pt-5">

          <div className="flex flex-col gap-3
                          sm:flex-row sm:items-center
                          sm:justify-between">

            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Rafli. All rights reserved.
            </p>

            <p className="text-xs text-gray-400 sm:text-right">
              Designed & Built with React and Tailwind CSS.
            </p>

          </div>
        </div>
      </div>
    </footer>
    );
};

