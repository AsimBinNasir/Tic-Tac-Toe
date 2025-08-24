import React, { useState } from 'react'


const App = () => {
  const initialDivs = Array(9).fill('');
  const initialFixedState = Array(9).fill(false);
  const [divContents, setDivContents] = useState(initialDivs);
  const [isFixed, setIsFixed] = useState(initialFixedState);
  const [divValues, setDivValues] = useState(0);
  const winX = ['X', 'X', 'X'];
  const winO = ['O', 'O', 'O'];
  const reset = () => {
    setDivContents(initialDivs);
    setIsFixed(initialFixedState);
    setDivValues(0);
  };

  const handleClick = (index) => {
    if (!isFixed[index]) {
      const newContents = [...divContents];
      const newFixedState = [...isFixed];


      const player = divValues % 2 === 0 ? 'X' : 'O';
      newContents[index] = player;
      newFixedState[index] = true;

      setDivContents(newContents);
      setIsFixed(newFixedState);
      setDivValues(divValues + 1);


      const board = Array.from({ length: 3 }, (_, r) =>
        newContents.slice(r * 3, r * 3 + 3)
      );

      const cols = board[0].map((_, c) => board.map(row => row[c]));

      const diagonals = [
        board.map((row, i) => row[i]),
        board.map((row, i) => row[row.length - 1 - i])
      ];

      const allLines = [...board, ...cols, ...diagonals];

      for (let line of allLines) {
        if (line.join('') === winX.join('')) {
          setTimeout(() => alert(`X wins!`), 0);
          reset();
          return;
        }
        if (line.join('') === winO.join('')) {
          setTimeout(() => alert(`O wins!`), 0);
          reset();
          return;
        }
      }

      if (newContents.every(cell => cell !== '')) {
        setTimeout(() => alert(`It's a draw`), 0);
        reset();
      }



      console.log('Board:', board);
      console.log('Rows:', board);
      console.log('Cols:', cols);
      console.log('Diags:', diagonals);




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
                {divContents[index]}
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