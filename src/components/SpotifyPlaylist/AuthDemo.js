import { useEffect, useState } from "react";

const CLIENT_ID = "<YOUR_SPOTIFY_CLIENT_ID>";
const REDIRECT_URI = "http://localhost:3000";
const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize";
const RESPONSE_TYPE = "token";
const SCOPES = [
  "user-read-playback-state",
  "user-read-currently-playing",
  "playlist-read-private"
];

export default function SpotifyAuthDemo() {
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const hash = window.location.hash;
    let storedToken = window.localStorage.getItem("spotify_token");

    if (!storedToken && hash) {
      const tokenFromHash = new URLSearchParams(hash.substring(1)).get("access_token");
      window.location.hash = "";
      window.localStorage.setItem("spotify_token", tokenFromHash);
      setToken(tokenFromHash);
    } else {
      setToken(storedToken);
    }
  }, []);

  const logout = () => {
    setToken("");
    window.localStorage.removeItem("spotify_token");
  };

  const fetchProfile = async () => {
    const res = await fetch("https://api.spotify.com/v1/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setProfile(data);
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      {!token ? (
        <a
          href={`${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=${RESPONSE_TYPE}&scope=${SCOPES.join(
            "%20"
          )}`}
        >
          Login to Spotify
        </a>
      ) : (
        <>
          <button onClick={logout}>Logout</button>
          <button onClick={fetchProfile}>Fetch Profile</button>
          {profile && (
            <div style={{ marginTop: 20 }}>
              <h3>Logged in as: {profile.display_name}</h3>
              <p>ID: {profile.id}</p>
              <p>Email: {profile.email}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
