import React from "react";
import { Navigate } from "react-router-dom";
import { StorageStringItem } from "@/common/tools/storage"; // Importa a classe StorageStringItem

const accessTokenStorageItem = new StorageStringItem("access-token", "local");

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const token = accessTokenStorageItem.get(); // Obtém o token do armazenamento

  if (!token) {
    // Se não houver token, redireciona para a página de login
    return <Navigate to="/" replace />;
  }

  return <>{children}</>; // Renderiza os filhos se o usuário estiver autenticado
};

export default ProtectedRoute;
