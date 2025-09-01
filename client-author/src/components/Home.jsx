import { useEffect, useRef, useState } from "react";

function Home() {
  let jwtToken = localStorage.getItem("jwt") || "";
  const verificationResult = useRef(null);
  function useAuth(url) {
    const [loadingFlag, setLoadingFlag] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
      fetch(url, {
        headers: {
          Authorization: `Bearer: ${jwtToken}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error");
          } else {
            return response.json();
          }
        })
        .then((jsonResponse) => (verificationResult.current = jsonResponse))
        .catch((error) => setError(error.message))
        .finally(() => setLoadingFlag(false));
    }, [url]);
    return { loadingFlag, error };
  }
  const { loadingFlag, error } = useAuth(
    "http://localhost:5000/api/author/auth/verification"
  );
  console.log(error);
  if (loadingFlag) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else if (error) {
    return (
      <div>
        <p>Server error was encountered.</p>
      </div>
    );
  } else {
    console.log(verificationResult.current);
    if (verificationResult.current.message)
      return (
        <div>
          <h1>Page for authors.</h1>
          <p>You are not logged in.</p>
          <p>{verificationResult.current.message}</p>
        </div>
      );
  }
}

export default Home;
