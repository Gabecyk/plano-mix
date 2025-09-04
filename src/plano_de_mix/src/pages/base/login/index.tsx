import { Building2, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import appRoutes from "@/common/routes";
import useAsync from "@/common/hooks/useAsync";
import { ILogin } from "@/common/models/login";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useUserContext } from "@/context/userContext";
import { StorageStringItem } from "@/common/tools/storage";
import { useEffect } from "react";
import LoginService from "@/common/services/api/login";
import RecoveryPassword from "./recoveryPassword";

const accessTokenStorageItem = new StorageStringItem("access-token", "local");

export default function LoginPage() {
  const navigate = useNavigate();
  const { login: setUser } = useUserContext();

  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const { execute: Login, loading: LoginLoading } = useAsync(
    LoginService.login
  );

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData: ILogin = Object.fromEntries(
      new FormData(e.target as HTMLFormElement).entries()
    ) as unknown as ILogin;

    try {
      const response = await Login(formData.Login, formData.Senha);
      accessTokenStorageItem.set(response);
      setUser(response);
      toast({
        title: "Login efetuado",
        description: "Você será redirecionado para o dashboard",
      });
      navigate(appRoutes.base.shoppingDashboard.link());
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Não foi possível efetuar login",
        description: "Tente novamente",
      });
    }
  }

  useEffect(() => {
    const token = accessTokenStorageItem.get();
    if (token) {
      navigate(appRoutes.base.shoppingDashboard.link());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Building2 className="h-6 w-6" />
            <h2 className="text-2xl font-bold">Plano de mix</h2>
          </div>
          <CardTitle className="text-center">Bem-vindo de volta</CardTitle>
          <CardDescription className="text-center">
            Faça login para acessar o dashboard de análise dos shoppings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  name="Login"
                  placeholder="Digite seu login"
                  className="pl-8"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  name="Senha"
                  placeholder="Digite sua senha"
                  type="password"
                  className="pl-8"
                />
              </div>
            </div>
            <div className="mt-2">
              <Button disabled={LoginLoading} className="w-full" type="submit">
                Entrar
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm">
            <button
              className="text-primary underline-offset-4 hover:underline"
              onClick={() => setIsResetModalOpen(true)}
            >
              Esqueceu sua senha?
            </button>
          </div>
        </CardFooter>
      </Card>

      <RecoveryPassword
        isResetModalOpen={isResetModalOpen}
        setIsResetModalOpen={setIsResetModalOpen}
      />
    </div>
  );
}
