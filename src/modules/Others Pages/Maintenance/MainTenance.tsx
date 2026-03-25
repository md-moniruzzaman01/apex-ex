import { useState, useEffect } from "react";
import maintenencePhoto from "../../../assets/girl-doing-yoga-light.png";

export default function MaintenancePage() {
  // Target date/time for maintenance completion
  const targetDate = new Date("2025-10-15T12:00:00");

  const calculateTimeLeft = () => {
    const difference = targetDate.getTime() - new Date().getTime();
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-10">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          🚧 Scheduled Maintenance
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Our platform is currently undergoing scheduled maintenance to improve our services.
          We apologize for the inconvenience and appreciate your patience. 
          We'll be back online shortly.
        </p>

        {/* Countdown Timer */}
        <div className="flex justify-center gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md">
            <div className="text-2xl font-semibold text-gray-900 dark:text-white">
              {timeLeft.days}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Days</div>
          </div>
          <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md">
            <div className="text-2xl font-semibold text-gray-900 dark:text-white">
              {timeLeft.hours}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Hours</div>
          </div>
          <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md">
            <div className="text-2xl font-semibold text-gray-900 dark:text-white">
              {timeLeft.minutes}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Minutes</div>
          </div>
          <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md">
            <div className="text-2xl font-semibold text-gray-900 dark:text-white">
              {timeLeft.seconds}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Seconds</div>
          </div>
        </div>

        <div className="mt-6">
          <img
            src={maintenencePhoto}
            alt="Under maintenance illustration"
            className="mx-auto max-w-full h-auto rounded-lg "
            width={500}
          />
        </div>

        {/* Contact Info */}
        <div className="mt-6 text-gray-700 dark:text-gray-300 text-sm space-y-1">
          <p>
            📧 Need help? Email us at{" "}
            <a
              href="mailto:support@example.com"
              className="underline hover:text-blue-600"
            >
              admin@example.net
            </a>
          </p>
          <p>
            📞 Call us:{" "}
            <a href="tel:+1234567890" className="underline hover:text-blue-600">
              +1 234 567 890
            </a>
          </p>
        </div>

        <p className="mt-4 text-gray-500 dark:text-gray-400 text-xs">
          Thank you for your understanding. We are working hard to restore full service as quickly as possible.
        </p>
      </div>
    </div>
  );
}
