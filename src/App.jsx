
// import React, { useState } from "react";
// import PdfViewer from "./components/PdfViewer";
// import RightPanel from "./components/RightPanel";
// import "./App.css";

// const App = () => {
//   const [highlight, setHighlight] = useState(false);

//   const handleHighlight = () => {
//     setHighlight(true);
//   };

//   return (
//     <div className="container">
//       <div className="left">
//         <PdfViewer highlight={highlight} />
//       </div>
//       <div className="right">
//         <RightPanel onClickHighlight={handleHighlight} />
//       </div>
//     </div>
//   );
// };

// export default App;



import React, { useState } from "react";
import PdfViewer from "./components/PdfViewer";
import RightPanel from "./components/RightPanel";
import "./App.css";

const App = () => {
  const [highlight, setHighlight] = useState(false);

  const handleHighlight = () => {
    setHighlight(true);
  };

  return (
    <div className="container">
      <div className="left">
        <PdfViewer highlight={highlight} />
      </div>
      <div className="right">
        <RightPanel onClickHighlight={handleHighlight} />
      </div>
    </div>
  );
};

export default App;

