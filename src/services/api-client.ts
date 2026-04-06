import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "23ff8da844f447e88c547d92eadd0fe3",
  },
});
