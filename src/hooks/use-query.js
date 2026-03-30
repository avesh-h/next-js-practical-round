import { useEffect, useState } from "react";

const useQuery = ({ url }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url);
        const data = await response.json();
        if ((Array.isArray(data) && data.length > 0) || data?.id) {
          setData(data);
        } else {
          setError(new Error("Post not found"));
        }
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return {
    data,
    loading,
    error,
  };
};

export default useQuery;
