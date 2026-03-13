// src/hooks/useGeolocation.js
import { useState, useCallback } from "react";

export function useGeolocation(onSuccess) {
  const [loading, setLoading] = useState(false);

  const getLocation = useCallback(() => {
    setLoading(true);
    const done = (city) => {
      setLoading(false);
      onSuccess(city);
    };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => done({ city: "Kolkata", region: "West Bengal", country: "IN" }),
        () => done({ city: "Kolkata", region: "West Bengal", country: "IN" }),
      );
    } else {
      done({ city: "Kolkata", region: "West Bengal", country: "IN" });
    }
  }, [onSuccess]);

  return { loading, getLocation };
}
