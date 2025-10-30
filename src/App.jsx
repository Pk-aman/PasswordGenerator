import { useState, useEffect } from "react";

import "./App.css";
import { useCallback } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [characterAllowed, setCharacterAllowed] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    const numbers = "0123456789";
    const characters = "!@#$%^&*()_+";

    let charactersToUse =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllowed) charactersToUse += numbers;
    if (characterAllowed) charactersToUse += characters;

    let newPassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charactersToUse.length);
      newPassword += charactersToUse.charAt(randomIndex);
    }
    console.log(newPassword);
    setPassword(newPassword);
  }, [length, numberAllowed, characterAllowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, characterAllowed]);

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-lg rounded-lg px-4 py-3 my-8 bg-gray-800">
        <h1 className="text-white text-center my-3">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            className="outline-none w-full px-3 py-1 bg-gray-100"
            value={password}
            placeholder="Password"
            readOnly
          />
          <button className="outline-none bg-blue-500 text-white px-3 py-o.5 shrink-0">
            copy
          </button>
        </div>
        <div className="flex gap-x-2 text-sm">
          <div className="flex items-center gap-x-3">
            <input
              type="range"
              min="8"
              max="36"
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="text-white">Length: {length}</label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={(e) => {
                setNumberAllowed((prv) => !prv);
              }}
            />
            <label className="text-white">Numbers</label>
            <input
              type="checkbox"
              checked={characterAllowed}
              onChange={(e) => {
                setCharacterAllowed((prv) => !prv);
              }}
            />
            <label className="text-white">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
