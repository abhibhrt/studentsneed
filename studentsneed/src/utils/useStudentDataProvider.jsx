import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import {
  setMyApplications,
  setTransactions,
  setLoading,
  setError,
} from "../redux/public/applicationSlice";

const useStudentDataProvider = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      dispatch(setLoading(true));
      try {
        // Applications
        const apps = await axios.get(`${import.meta.env.VITE_API_URL}/applications/me`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        dispatch(setMyApplications(apps.data));

        // Transactions
        const txns = await axios.get(`${import.meta.env.VITE_API_URL}/applied/me`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        dispatch(setTransactions(txns.data));

        dispatch(setLoading(false));
      } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
        dispatch(setLoading(false));
      }
    };

    fetchData();
  }, [dispatch]);
};

export default useStudentDataProvider;