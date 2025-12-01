import React from "react";
import { useNewsletter } from "@/app/hooks/useNewsletter";

export const Newsletter: React.FC = () => {
  const {
    email,
    isLoading,
    isSuccess,
    error,
    handleEmailChange,
    handleSubmit,
  } = useNewsletter();

  return (
    <div className="flex flex-col space-y-4">
      <h3 className="text-white text-lg font-semibold">Newsletter</h3>
      <p className="text-gray-300 text-sm">
        Subscribe to our weekly digest of new names.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
        <div className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Email address"
            className="flex-1 px-4 py-2 bg-[#34495e] text-white placeholder-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-black text-white font-semibold rounded hover:bg-blue-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isLoading ? "Joining..." : "Join"}
          </button>
        </div>
        {error && <p className="text-red-400 text-xs">{error}</p>}
        {isSuccess && (
          <p className="text-green-400 text-xs">Successfully subscribed!</p>
        )}
      </form>
    </div>
  );
};
