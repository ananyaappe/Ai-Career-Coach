import React, { useState } from "react";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(
      "https://YOUR_REGION-YOUR_PROJECT.cloudfunctions.net/analyzeResume",
      formData
    );

    setResult(res.data.result);
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <br /><br />
      <button onClick={handleUpload}>Analyze</button>

      <pre style={{ marginTop: "20px" }}>{result}</pre>
    </div>
  );
}

export default Upload;
