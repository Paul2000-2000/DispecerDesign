import axios from "axios";

export const fetchDrivers = async () => {
  const res = await axios.get("/drivers");
  return res.data;
};
