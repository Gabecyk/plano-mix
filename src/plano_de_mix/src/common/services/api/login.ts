import api from "../config/api";
import { Service } from "../config/apiPublic";

const LoginService = {
  login: (Login: string, Senha: string) =>
    Service(api.post(`/Login/login`, { Login, Senha })),
};

export default LoginService;
