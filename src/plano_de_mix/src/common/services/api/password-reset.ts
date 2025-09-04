import api from "../config/api";
import { Service } from "../config/apiPublic";

const PasswordResetService = {
  requestReset: (email: string) =>
    Service(
      api.post(`/PasswordReset/request-reset`, email, {
        headers: {
          "Content-Type": "application/json", // Define que o conteúdo do body é JSON
        },
      })
    ),

  resetPassword: (email: string, newPassword: string, token: string) =>
    Service(
      api.post(`/PasswordReset/reset-password`, { email, newPassword, token })
    ),
};

export default PasswordResetService;
