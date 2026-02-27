import axios from "axios";

export const savePage = (data) =>
  axios.post("http://localhost:5000/api/pages", data);
