import { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081",
});

const useFetchAxios = (endpoint, options = {}) => {
  const { page = 1, limit = 5, token = null } = options;

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Auth header
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  // GET data
  const getData = async () => {
    setLoading(true);
    try {
      const res = await api.get(endpoint, {
        params: { _page: page, _limit: limit },
        headers: authHeader,
      });
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // POST
  const postData = async (body) => {
    const res = await api.post(endpoint, body, {
      headers: authHeader,
    });
    setData((prev) => [res.data, ...prev]);
  };

  // PUT
  const updateData = async (id, body) => {
    const res = await api.put(`${endpoint}/${id}`, body, {
      headers: authHeader,
    });
    
    setData((prev) =>
      prev.map((item) => (item.id === id ? res.data : item))
    );
  };

  // DELETE
  const deleteData = async (id) => {
    await api.delete(`${endpoint}/${id}`, {
      headers: authHeader,
    });
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const updateDataOnly = async (id, body) => {
    const res = await api.patch(`${endpoint}/${id}`, body, {
      headers: authHeader,
    });
    
    setData((prev) =>
      prev.map((item) => (item.id === id ? res.data : item))
    );
  };

  // Fetch on endpoint or page change
  useEffect(() => {
    getData();
  }, [endpoint, page]);

  // 🔥 Helper: fetch images separately
    return {
    data,
    loading,
    error,
    getData,
    postData,
    updateData,
    deleteData,
    updateDataOnly,
  };
};

export default useFetchAxios;
