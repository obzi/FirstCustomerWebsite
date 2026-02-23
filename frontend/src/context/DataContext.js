import React, { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const timestamp = new Date().getTime();
      const res = await fetch(`/data.json?t=${timestamp}`);
      if (!res.ok) throw new Error("Nepodařilo se načíst data");
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      console.error("Data fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#C8A97E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#F5F0E8]/50 text-sm tracking-wider uppercase">Načítání...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <p className="text-red-400 text-sm">Chyba při načítání dat</p>
      </div>
    );
  }

  return (
    <DataContext.Provider value={{ data, refreshData: fetchData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};
