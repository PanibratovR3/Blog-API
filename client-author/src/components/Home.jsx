import { useEffect, useRef, useState } from "react";

function Home() {
  let jwtToken = localStorage.getItem("jwt") || "";
  const verificationResult = useRef(null);
  function useAuth(url) {
    const [loadingFlag, setLoadingFlag] = useState(true);
    useEffect(() => {
      fetch(url, {
        headers: {
          Authorization: `Bearer: ${jwtToken}`,
        },
      })
        .then((response) => response.json())
        .then((jsonResponse) => (verificationResult.current = jsonResponse))
        .finally(() => setLoadingFlag(false));
    }, [url]);
    return loadingFlag;
  }
  const loadingFlag = useAuth(
    "http://localhost:5000/api/author/auth/verification"
  );
  if (loadingFlag) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else {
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
