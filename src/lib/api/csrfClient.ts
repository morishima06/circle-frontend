// src/lib/api/csrfClient.ts

import axios from "axios";

import apiConfig from "@/lib/api/config";

const csrfClient = axios.create(apiConfig);

export default csrfClient;
