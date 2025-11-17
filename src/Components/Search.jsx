// src/components/Search.jsx
import React, { useState } from "react";
import { useStateContext } from "../Context";

const Search = () => {
  const { setPlace } = useStateContext();
  const [q, setQ] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    console.log("Search submitted:", trimmed);
    setPlace(trimmed);   // <- this should trigger context effect and fetch new weather
    setQ("");
  };

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search city"
        style={{ padding: 8, borderRadius: 20 }}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default Search;
