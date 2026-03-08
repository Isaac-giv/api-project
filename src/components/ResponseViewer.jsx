import React from 'react';

const ResponseViewer = ({ response }) => {
  return (
    <div className="panel">
      <h3>📦 Response</h3>
      <pre>{JSON.stringify(response, null, 2)}</pre>
    </div>
  );
};

export default ResponseViewer;