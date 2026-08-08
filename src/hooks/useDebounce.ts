import { useState, useEffect } from "react";

function useDebounce<T>(qiymat: T, kechikish: number): T {
  const [debouncedQiymat, setDebouncedQiymat] = useState(qiymat);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQiymat(qiymat);
    }, kechikish);

    return () => clearTimeout(timer); // Cleanup
  }, [qiymat, kechikish]);

  return debouncedQiymat;
}

export default useDebounce;
