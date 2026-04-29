import React from 'react';
import { trpc } from './utils/trpc';

const InternData = () => {

  const hello = trpc.getWelcomeMessage.useQuery();
  const status = trpc.getInternStatus.useQuery({ name: "Khushali" });

  if (hello.isLoading || status.isLoading) return <div className="loader">Syncing API...</div>;

  return (
    <div style={{ 
      fontFamily: 'Segoe UI', 
      padding: '30px', 
      backgroundColor: '#f4f7f6', 
      borderRadius: '15px',
      maxWidth: '500px',
      margin: '20px auto',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
        Intern Control Center
      </h2>
      
      <p style={{ fontStyle: 'italic', color: '#7f8c8d' }}>{hello.data}</p>

      <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '10px', marginTop: '20px' }}>
        <p><strong>User:</strong> Khushali</p>
        <p><strong>Status:</strong> <span style={{ color: 'green' }}>● {status.data?.status}</span></p>
        <p><strong>Tasks:</strong> {status.data?.tasksCompleted} Completed</p>
      </div>

      <footer style={{ marginTop: '20px', fontSize: '12px', color: '#bdc3c7' }}>
        Auto-validated via Zod & tRPC
      </footer>
    </div>
  );
};

export default InternData;