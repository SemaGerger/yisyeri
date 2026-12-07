  import React from "react";
  import { Link } from "react-router-dom";
  import siteConfig from "../../../config/siteConfig";
  import Navbar from "../../main/header/Navbar";

  const Header = () => {
    return (
      <header className="fixed top-0 left-0 w-full bg-white shadow-md py-3 px-4 xl:px-12 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center z-50">
        <div className="col-start-1 justify-self-start">
          <div className="relative w-[60px] h-[48px] select-none">
            <a href="/" onContextMenu={(e) => e.preventDefault()}>
              <img
                src={siteConfig.SITE_LOGO}
                alt="Logo"
                className="h-15 absolute top-0 left-0 z-10 select-none"
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
              />
              <img
                src={siteConfig.SITE_YAZISI}
                alt="Logo Yazısı"
                className="h-15 absolute top-0 left-0 z-0 animate-wiggleOnce select-none pointer-events-none"
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
              />
            </a>
          </div>
        </div>

        <Navbar />

        <div className="hidden xl:flex col-start-3 justify-self-end items-center gap-5">
          <Link to="/cop31" aria-label="COP31 sayfasına git" className="flex items-center">
            <img
              src={siteConfig.COP31_LOGO}
              alt="COP31 Türkiye Antalya"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <a
            href={siteConfig.BELEDIYE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center"
          >
            <img
              src={siteConfig.LOGO2}
              alt={siteConfig.BELEDIYE_NAME}
              className="h-12 w-auto object-contain"
            />
          </a>
        </div>
      </header>
    );
  };

  export default Header;
