import React, { useState } from "react";

export const SettingsUI: React.FC = () => {
  const [profile, setProfile] = useState({
    name: "Altaf",
    bio: "Quantum Secure Chat Developer ⚛️",
    avatar: "",
    theme: "dark"
  });

  return (
    <div className="p-4 bg-gray-800 text-white rounded-2xl mt-4 shadow-md">
      <h2 className="text-lg mb-3">⚙ Application Settings</h2>

      <input
        className="block w-full p-2 bg-gray-700 rounded mb-2"
        placeholder="Profile Avatar"
        value={profile.avatar}
        onChange={e => setProfile({ ...profile, avatar: e.target.value })}
      />

      <select
        className="w-full p-2 bg-gray-700 rounded mb-2"
        value={profile.theme}
        onChange={e => setProfile({ ...profile, theme: e.target.value })}
      >
        <option value="dark">Dark Theme</option>
        <option value="light">Light Theme</option>
      </select>

      <textarea
        className="block w-full p-2 bg-gray-700 rounded"
        rows={2}
        placeholder="Bio"
        value={profile.bio}
        onChange={e => setProfile({ ...profile, bio: e.target.value })}
      />

      <button className="mt-2 bg-green-600 px-3 py-1 rounded">Save ✅</button>

      <div className="mt-3">
        {profile.avatar && (
          <img src={profile.avatar} className="w-16 h-16 rounded-full border" />
        )}
      </div>
    </div>
  );
};
