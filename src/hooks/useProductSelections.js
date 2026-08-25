import { useState } from "react";

function useProductSelections(defaultSelections) {
  const [selections, setSelections] = useState(defaultSelections);

  const updateSelection = (fieldId, value) => {
    setSelections((currentSelections) => ({
      ...currentSelections,
      [fieldId]: value,
    }));
  };

  return {
    selections,
    updateSelection,
  };
}

export default useProductSelections;
