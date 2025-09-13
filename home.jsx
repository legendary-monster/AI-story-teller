import { useState } from "react";

function BedtimeStoryApp() {
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("");
  const [animal, setAnimal] = useState("");
  const [story, setStory] = useState("");

  const generateStory = async () => {
    const response = await fetch("/api/generateStory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, theme, animal }),
    });
    const data = await response.json();
    setStory(data.story);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold">✨ Bedtime Story Generator</h1>
      <input
        type="text"
        placeholder="Child's Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full my-2"
      />
      <input
        type="text"
        placeholder="Theme (space, jungle, princess...)"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="border p-2 w-full my-2"
      />
      <input
        type="text"
        placeholder="Favorite Animal"
        value={animal}
        onChange={(e) => setAnimal(e.target.value)}
        className="border p-2 w-full my-2"
      />
      <button onClick={generateStory} className="bg-blue-500 text-white p-2 rounded">
        Generate Story
      </button>

      {story && (
        <div className="mt-4 p-4 bg-yellow-50 rounded shadow">
          <h2 className="font-bold">Your Story:</h2>
          <p>{story}</p>
        </div>
      )}
    </div>
  );
}

export default BedtimeStoryApp;
