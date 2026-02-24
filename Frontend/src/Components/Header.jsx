import { Menu, X } from "lucide-react";
import { useRef, useState, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = ({
  t,
  isLoggedIn,
  language,
  setLanguage,
  currentPage,
  setCurrentPage,
  mobileMenuOpen,
  setMobileMenuOpen,
  handleLogout
}) => {

  const tabs = isLoggedIn
    ? [
        { label: t.dashboard, value: "dashboard" },
        { label: t.track, value: "track" },
        { label: t.logout, value: "logout" },
      ]
    : [
        { label: t.home, value: "home" },
        { label: t.report, value: "login" }
      ];

  const languages = ["eng", "tel", "mal"];

  /* ================= DESKTOP NAV ================= */

  const navContainerRef = useRef(null);
  const navButtonRefs = useRef({});
  const [navSliderStyle, setNavSliderStyle] = useState({});

  useLayoutEffect(() => {
    const activeButton = navButtonRefs.current[currentPage];
    if (activeButton && navContainerRef.current) {
      const containerRect = navContainerRef.current.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setNavSliderStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    }
  }, [currentPage, isLoggedIn, language]);

  /* ================= MOBILE NAV ================= */

  const navContainerRefMobile = useRef(null);
  const navButtonRefsMobile = useRef({});
  const [navSliderStyleMobile, setNavSliderStyleMobile] = useState({});

  useLayoutEffect(() => {
    if (!mobileMenuOpen) return;

    const activeButton = navButtonRefsMobile.current[currentPage];
    if (activeButton && navContainerRefMobile.current) {
      const containerRect =
        navContainerRefMobile.current.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setNavSliderStyleMobile({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    }
  }, [currentPage, mobileMenuOpen, language]);

  /* ================= DESKTOP LANGUAGE ================= */

  const langContainerRef = useRef(null);
  const langButtonRefs = useRef({});
  const [langSliderStyle, setLangSliderStyle] = useState({});

  useLayoutEffect(() => {
    const activeButton = langButtonRefs.current[language];
    if (activeButton && langContainerRef.current) {
      const containerRect = langContainerRef.current.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setLangSliderStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    }
  }, [language]);

  /* ================= MOBILE LANGUAGE ================= */

  const langContainerRefMobile = useRef(null);
  const langButtonRefsMobile = useRef({});
  const [langSliderStyleMobile, setLangSliderStyleMobile] = useState({});

  useLayoutEffect(() => {
    if (!mobileMenuOpen) return;

    const activeButton = langButtonRefsMobile.current[language];
    if (activeButton && langContainerRefMobile.current) {
      const containerRect =
        langContainerRefMobile.current.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setLangSliderStyleMobile({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    }
  }, [language, mobileMenuOpen]);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <>
      <motion.header
        layout
        initial={false}
        animate={{
          borderRadius: mobileMenuOpen ? "24px" : "999px",
          paddingTop: mobileMenuOpen ? "16px" : "8px",
          paddingBottom: mobileMenuOpen ? "16px" : "8px",
          marginTop: mobileMenuOpen ? "12px" : "16px",
        }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 18,
          mass: 0.8,
        }}
        className="
sticky top-4 left-0 w-full z-50
backdrop-blur-2xl
bg-white/10
border border-white/30
shadow-[0_20px_60px_rgba(0,0,0,0.25)]
px-2
">
        <div className="max-w-7xl mx-auto px-4 py-4 relative flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-2 z-10">
            <img src="/Logo-1.png" alt="Logo" className="w-20 h-12 object-contain" />
            <div>
              <div className="text-2xl font-bold text-purple-700">
                {t.appName}
              </div>
              <div className="text-xs text-gold-600 font-semibold">
                {t.tagline}
              </div>
            </div>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2">
            <div
              ref={navContainerRef}
              className="relative flex gap-2 p-2 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 shadow-lg"
            >
              <motion.div
                animate={navSliderStyle}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="absolute top-2 bottom-2 rounded-full bg-purple-600/90"
              />

              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  ref={(el) => (navButtonRefs.current[tab.value] = el)}
                  onClick={() => {
                    if (tab.value === "logout") setShowLogoutModal(true);
                    else setCurrentPage(tab.value);
                  }}
                  className={`
                      relative px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all duration-300
                      ${
                        tab.value === "logout"
                          ? "text-red-500 hover:text-white hover:bg-red-600/90 hover:shadow-[0_0_20px_rgba(239,68,68,0.8)]"
                          : currentPage === tab.value
                            ? "text-white"
                            : "text-black"
                      }
                      `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </nav>

          {/* DESKTOP LANGUAGE */}
          <div className="hidden md:flex ml-auto">
            <div
              ref={langContainerRef}
              className="relative flex gap-1 p-1 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 shadow-md"
            >
              <motion.div
                animate={langSliderStyle}
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                className="absolute top-1 bottom-1 rounded-full bg-purple-600/90"
              />

              {languages.map((lang) => (
                <button
                  key={lang}
                  ref={(el) => (langButtonRefs.current[lang] = el)}
                  onClick={() => setLanguage(lang)}
                  className={`relative px-3 py-1 text-sm font-bold rounded-full
                  ${language === lang ? "text-white" : "text-black"}`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t p-4 flex flex-col gap-6"
            >
              {/* MOBILE NAV */}
              <div
                ref={navContainerRefMobile}
                className="relative flex w-full gap-2 p-2 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 shadow-lg"
              >
                <motion.div
                  animate={navSliderStyleMobile}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="absolute top-2 bottom-2 rounded-full bg-purple-600/90"
                />

                {tabs.map((tab) => (
                  <button
                    key={tab.value}
                    ref={(el) =>
                      (navButtonRefsMobile.current[tab.value] = el)
                    }
                    onClick={() => {
                      if (tab.value === "logout") setShowLogoutModal(true);
                      else setCurrentPage(tab.value);
                      setMobileMenuOpen(false);
                    }}
                    className={`relative flex-1 text-center py-2 rounded-full font-medium
                    ${currentPage === tab.value ? "text-white" : "text-black"}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* MOBILE LANGUAGE */}
              <div
                ref={langContainerRefMobile}
                className="relative flex gap-1 p-1 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 shadow-md"
              >
                <motion.div
                  animate={langSliderStyleMobile}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  className="absolute top-1 bottom-1 rounded-full bg-purple-600/90"
                />

                {languages.map((lang) => (
                  <button
                    key={lang}
                    ref={(el) =>
                      (langButtonRefsMobile.current[lang] = el)
                    }
                    onClick={() => {
                      setLanguage(lang);
                      setMobileMenuOpen(false);
                    }}
                    className={`relative flex-1 text-center py-1 rounded-full font-bold
                    ${language === lang ? "text-white" : "text-black"}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[100]">
          <div className="bg-white rounded-2xl p-6 shadow-xl w-80 text-center">
            <h3 className="text-lg font-bold mb-4">Confirm Logout</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  handleLogout();
                }}
                className="
                      px-4 py-2 rounded-lg 
                      bg-red-600 text-white
                      shadow-[0_0_20px_rgba(239,68,68,0.6)]
                      hover:shadow-[0_0_30px_rgba(239,68,68,0.9)]
                      hover:scale-105
                      transition-all duration-300
                      "
                >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
