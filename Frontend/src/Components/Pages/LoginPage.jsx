import React, { useEffect, useState } from "react";
import { Phone, MapPin, Lock } from "lucide-react";

const LoginPage = ({ setIsLoggedIn, setUserRole, setCurrentPage, t }) => {
  const [formData, setFormData] = useState({
    phone: "",
    role: "victim",
    location: "",
  });

  const verifyToken = async (jwtToken) => {
      const response = await fetch("https://backend-fhin.onrender.com/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          accessToken: jwtToken
        })
      });

      const data = await response.json();

      if (data.success) {
        setIsLoggedIn(true);
        setCurrentPage("dashboard");
      } else {
        console.log("OTP Failed", data);
      }
    };


  const sendOTP = () => {
    if (!formData.phone) {
      alert("Enter phone number");
      return;
    }

     if (!window.initSendOTP) {
      alert("OTP script not loaded");
      return;
    }

    const configuration = {
      widgetId: "36627264575a303231323337",
      tokenAuth: "494928T8b374kZiib369954553P1",
      identifier: `+91${formData.phone}`,
      success: (data) => {
        console.log("OTP Success:", data);
        verifyToken(data.message);   // 🔥 THIS IS THE FIX
      },
      failure: (error) => {
        console.log("OTP Failed:", error);
      },
    };

    if (window.initSendOTP) {
      window.initSendOTP(configuration);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-purple-700 mb-2">
          {t.secureLogin}
        </h2>
        <p className="text-gray-600 mb-6">{t.enterPhone}</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Phone size={18} /> {t.phoneNumber}
            </label>
            <input
              type="tel"
              maxLength="10"
              pattern="[0-9]{10}"
              placeholder="Enter 10-digit mobile number"
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                setFormData({ ...formData, phone: value });
              }}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.selectRole}
            </label>
            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700 focus:outline-none"
            >
              <option value="victim">{t.victim}</option>
              <option value="witness">{t.witness}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <MapPin size={18} /> {t.location}
            </label>
            <input
              type="text"
              placeholder="City/District"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700 focus:outline-none"
            />
          </div>

          <button
            onClick={sendOTP}
            className="w-full bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-3 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            <Lock size={20} /> {t.sendOTP}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
