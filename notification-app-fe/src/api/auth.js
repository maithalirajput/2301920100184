import axios from "axios";

const BASE_URL = "http://20.244.56.144/evaluation-service";

const userData = {
  email: "cse23288@glbitm.ac.in",
  name: "Maithali Rajput",
  rollNo: "2301920100184",
  accessCode: "xxkJnk",
  clientID: "",
  clientSecret: "",
};

export async function registerUser() {
  try {
    const response = await axios.post(`${BASE_URL}/register`, {
      email: userData.email,
      name: userData.name,
      mobileNo: "8859656664",
      githubUsername: "maithalirajput",
      rollNo: userData.rollNo,
      accessCode: userData.accessCode,
    });

    console.log("Registration Success");
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}