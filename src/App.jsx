import React, { useState } from 'react'


const App = () => {
  const initialDivs = Array(9).fill('');
  const initialFixedState = Array(9).fill(false);


  const [divContents, setDivContents] = useState(initialDivs);
  const [isFixed, setIsFixed] = useState(initialFixedState);
  const [divValues, setDivValues] = useState(0)
  const handleClick = (index) => {
        if (!isFixed[index]) {
            const newContents = [...divContents];
            const newFixedState = [...isFixed];
            setDivValues(divValues + 1);

            if (newContents[index] === '') {
                newContents[index] = divValues % 2 === 0 ? 'X' : 'O';
            } else if (newContents[index] === divValues) {
                newFixedState[index] = true;
            }

            setDivContents(newContents);
            setIsFixed(newFixedState);
        }
    };


  return (
    <div className="min-h-screen flex  flex-col items-center bg-purple-700">
      <div className="mt-12">
        <h1 className="text-4xl font-bold mb-4 text-white text-center">Tic-Tac-Toe</h1>
        <div className="bg-purple-500 p-6 rounded-lg shadow-lg">
          <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, index) => (
              <div
                key={index}
                className="w-25 h-25 rounded-md bg-white flex items-center justify-center text-6xl text-purple-700 cursor-pointer hover:bg-gray-200"
                onClick={() => handleClick(index)}>
                { divContents[index] }
                {/* Cell content goes here */}
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  )
}

export default App