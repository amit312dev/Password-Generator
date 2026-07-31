import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  // State management for password configuration and output
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  
  // NEW STATE: Tracks whether the password has been copied to show feedback
  const [isCopied, setIsCopied] = useState(false);

  // useRef hook to hold reference of the input element directly from the DOM
  const passwordRef = useRef(null);

  // Core function to generate a random password using combinations of selected characters
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    // Conditionally include numbers or special characters based on user selection
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "~!@#$%^&*()-_+=`";

    // Loop runs based on the selected length slider value
    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    
    // Updating password state triggers component re-render to display new password
    setPassword(pass);

  }, [length, numberAllowed, charAllowed, setPassword]);

  // Function to handle highlighting and copying text to client clipboard
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    
    // Trigger the UI change to show "Copied!"
    setIsCopied(true);
    
    // Revert button text back to "Copy" after 2 seconds
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }, [password]);

  // useEffect triggers auto password generation every time the configurations change
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator, length, numberAllowed, charAllowed]);

  return (
    <>
      {/* Outer card wrapper */}
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-2 my-6 font-bold bg-gray-600 text-white">
        <h1 className="text-white text-center my-4">Password Generator</h1>
        
        {/* Input box and Copy button container */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-gray-800">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 text-orange-500 bg-transparent font-medium"
            placeholder="password"
            readOnly
            ref={passwordRef} // Attaches input DOM element node to passwordRef
          />
          <button 
            onClick={copyPasswordToClipboard}
            // Dynamic styling: turns green when copied, shifts with a smooth transition
            className={`${
              isCopied ? "bg-green-600 hover:bg-green-700" : "bg-blue-500 hover:bg-blue-700"
            } text-white font-bold py-2 px-4 rounded-r-lg shrink-0 transition-all duration-200`}
          >
            {isCopied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Dynamic Controls panel (Length Slider, Checkboxes) */}
        <div className="flex text-sm gap-x-2">
          {/* Password Length Slider */}
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="mr-2"
            />
            <label className="text-white">
              Length: {length}
            </label>
          </div>
          
          {/* Numbers allowance checkbox */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              id="numbers"
              defaultChecked={numberAllowed}
              onChange={() => setNumberAllowed(prev => !prev)}
              className="mr-2"
            />
            <label htmlFor="numbers" className="text-white">
              Numbers
            </label>
          </div>
          
          {/* Special characters allowance checkbox */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              id="characters"
              defaultChecked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="mr-2"
            />
            <label htmlFor="characters" className="text-white">
              Characters
            </label>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
