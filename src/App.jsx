import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import HamdiFaridCV from "./HamdiFaridCV";

function App() {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Hamdi_Farid_CV",
  });

  return (
    <div className="bg-gray-200 min-h-screen p-6">
      <div className="flex justify-center mb-6">
        <button
          onClick={handlePrint}
          className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90"
        >
          Download PDF
        </button>
      </div>

      <div ref={componentRef}>
        <HamdiFaridCV />
      </div>
    </div>
  );
}

export default App;