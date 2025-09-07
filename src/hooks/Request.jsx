import { useEffect, useState } from "react";

const baseUrl = "https://newsapi.org/v2/everything";
const apiKey = "1d852f9c54e04614bfb80e91a7fe90be";

const useRequest = ({ dateFrom, keyword }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!keyword) {
      return;
    }

    const fetchNews = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const fullUrl = `${baseUrl}?q=${keyword}&from=${dateFrom}&sortBy=publishedAt&apiKey=${apiKey}`;

        setUrl(fullUrl);

        const response = await fetch(fullUrl);

        if (!response.ok) {
          throw new Error(response.status);
        }

        const result = await response.json();
        setData(result.articles || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNews();
  }, [keyword, dateFrom]);

  return { data, isLoading, error, url };
};

export default useRequest;

