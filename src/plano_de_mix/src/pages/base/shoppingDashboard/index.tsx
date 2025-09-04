import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Plus,
  Search,
  ShoppingBag,
  FileText,
  TrendingUp,
  Trash,
} from "lucide-react";
import useAsync from "@/common/hooks/useAsync";
import ShoppingService from "@/common/services/api/shopping";
import { IShopping } from "@/common/models/shopping";
import CreateShopping from "./components/createShopping";
import { useUserContext } from "@/context/userContext";
import { useNavigate } from "react-router-dom";
import EditShopping from "./components/editShopping";

type Relatorio = {
  id: number;
  shoppingId: number;
  mes: string;
  visitantes: number;
  vendas: number;
};

const relatoriosData: Relatorio[] = [
  {
    id: 1,
    shoppingId: 1,
    mes: "Janeiro",
    visitantes: 10000,
    vendas: 450000,
  },
  {
    id: 2,
    shoppingId: 1,
    mes: "Fevereiro",
    visitantes: 9000,
    vendas: 400000,
  },
  {
    id: 3,
    shoppingId: 1,
    mes: "Março",
    visitantes: 11000,
    vendas: 550000,
  },
  {
    id: 4,
    shoppingId: 2,
    mes: "Janeiro",
    visitantes: 15000,
    vendas: 700000,
  },
  {
    id: 5,
    shoppingId: 2,
    mes: "Fevereiro",
    visitantes: 14000,
    vendas: 650000,
  },
  {
    id: 6,
    shoppingId: 2,
    mes: "Março",
    visitantes: 16000,
    vendas: 800000,
  },
];

export default function ShoppingDashboardPage() {
  const [searchShopping, setSearchShopping] = useState("");
  const [selectedShopping, setSelectedShopping] = useState<
    IShopping | undefined
  >(undefined);
  const [isAddReportOpen, setIsAddReportOpen] = useState(false);
  const { user, logout } = useUserContext();
  const navigate = useNavigate();

  const handleSelectShopping = (shopping: IShopping) => {
    setSelectedShopping(shopping);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const { execute: fetchShoppingData, value: shoppingData } = useAsync(
    ShoppingService.getAll
  );

  const { execute: deleteShopping, loading: isDeletingShopping } = useAsync(
    ShoppingService.delete
  );

  async function handleDeleteShopping(shoppingId: number) {
    await deleteShopping(shoppingId).then(fetchShoppingData);
  }

  useEffect(() => {
    fetchShoppingData();
  }, [fetchShoppingData]);

  const filteredShoppingData = shoppingData?.filter((shopping) =>
    shopping.nome.toLowerCase().includes(searchShopping.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard de Shoppings</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="font-medium">{user?.Nome}</span>
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                {user?.Nome?.[0].toUpperCase()}
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleLogout}>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex justify-between flex-wrap gap-4 items-center mb-6">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            onChange={(e) => setSearchShopping(e.target.value)}
            type="text"
            placeholder="Pesquisar shopping"
            className="pl-8 pr-4 w-64"
          />
        </div>
        <CreateShopping onSubmit={fetchShoppingData} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredShoppingData?.map((shopping) => (
          <Card key={shopping.iD_Shopping}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between w-full">
                <ShoppingBag className="mr-2" />
                {shopping.nome}{" "}
                <div className="flex gap-4 items-center">
                  <EditShopping
                    onSubmit={fetchShoppingData}
                    shoppingData={shopping}
                  />
                  <button
                    disabled={isDeletingShopping}
                    onClick={() => handleDeleteShopping(shopping.iD_Shopping)}
                  >
                    <Trash className="cursor-pointer text-error" />
                  </button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleSelectShopping(shopping)}
            >
              <p>
                <strong>Localização:</strong> {shopping.localizacao}
              </p>
              <p>
                <strong>Número de Lojas:</strong> 200
              </p>
              <p>
                <strong>Observação</strong> {shopping.observacao}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedShopping && (
        <div>
          <h2 className="text-2xl font-bold mb-4 ">
            Dashboard: {selectedShopping.nome}
          </h2>
          <Tabs defaultValue="overview">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="reports">Visitas</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Visitantes por Mês</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={relatoriosData.filter(
                          (r) => r.shoppingId === selectedShopping.iD_Shopping
                        )}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mes" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="visitantes" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Vendas por Mês</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={relatoriosData.filter(
                          (r) => r.shoppingId === selectedShopping.iD_Shopping
                        )}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mes" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="vendas" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="reports">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Visitas</h3>
                <Dialog
                  open={isAddReportOpen}
                  onOpenChange={setIsAddReportOpen}
                >
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" /> Adicionar Visita
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Adicionar Nova Visita</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4">
                      <Input type="month" placeholder="Mês/Ano" />
                      <Input type="number" placeholder="Número de Visitantes" />
                      <Input type="number" placeholder="Total de Vendas" />
                      <Button onClick={() => setIsAddReportOpen(false)}>
                        Salvar
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatoriosData
                  .filter((r) => r.shoppingId === selectedShopping.iD_Shopping)
                  .map((relatorio) => (
                    <Card key={relatorio.id}>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <FileText className="mr-2" />
                          {relatorio.mes}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p>
                          <strong>Visitantes:</strong>{" "}
                          {relatorio.visitantes.toLocaleString()}
                        </p>
                        <p>
                          <strong>Vendas:</strong> R${" "}
                          {relatorio.vendas.toLocaleString()}
                        </p>
                        <div className="mt-2 flex items-center text-green-600">
                          <TrendingUp className="mr-1" />
                          <span>+5% em relação ao mês anterior</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
