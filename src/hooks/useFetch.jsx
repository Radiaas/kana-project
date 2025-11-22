import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(json => {
        console.log("API Data:", json);
        setData(json);
        setLoading(false);
      })
      .catch((err) => console.error("Error:", err));
  }, [url]);

  return { data, loading };
}
