"use client";

import { useState } from "react";

export default function admin() {
  const [visivel, setVisivel] = useState(false);

  return (
    <div className="bg-amber-200">
      <h2 className="text-3xl">pinto</h2>
      <button onClick={() => setVisivel(!visivel)}>sexo</button>

      {visivel ? (
        <div>
          <h2>sexo</h2>
        </div>
      ) : (
        <div className="bg-off-white-500">
          <h3>putaria</h3>
        </div>
      )}
    </div>
  );
}
