import React, { useState, useEffect } from "react";

const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 flex flex-col md:flex-row items-center justify-between shadow-lg z-50">
      <p className="mb-2 md:mb-0 text-sm">
        Ta strona korzysta z plików cookies, aby zapewnić najlepsze
        doświadczenia użytkownika.{" "}
        <a href="/polityka-cookies" className="underline text-blue-400">
          Dowiedz się więcej
        </a>
      </p>
      <button
        onClick={acceptCookies}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
      >
        Akceptuję
      </button>
    </div>
  );
};

export default CookieConsent;