import { useEffect, useState } from 'react';

interface ApiResponse {
  message: string;
}

function App() {
   const [data, setData] = useState<ApiResponse | null>(null); 

  useEffect(() => {
    const fetchData = async () => {
      try {
     const res = await fetch('/api');
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }
        const data = await res.json()
        setData(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  return (
  <div>
    <h1>API response:</h1>
    <p>{data?.message}</p>  
  </div>
);
}

export default App;