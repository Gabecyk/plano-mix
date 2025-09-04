import useAsync from "@/common/hooks/useAsync";
import { ICreateShopping } from "@/common/models/shopping";
import ShoppingService from "@/common/services/api/shopping";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { useState } from "react";

interface ICreateShoppingProps {
  onSubmit: () => void;
}

export default function CreateShopping(props: ICreateShoppingProps) {
  const [isAddShoppingOpen, setIsAddShoppingOpen] = useState(false);

  const { execute: createShopping, loading: createShoppingLoading } = useAsync(
    ShoppingService.create
  );

  async function handleCreateShopping(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = Object.fromEntries(
      new FormData(e.target as HTMLFormElement).entries()
    ) as unknown as ICreateShopping;

    await createShopping(formData);

    setIsAddShoppingOpen(false);
    props.onSubmit();
  }

  return (
    <Dialog open={isAddShoppingOpen} onOpenChange={setIsAddShoppingOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Adicionar Shopping
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar Novo Shopping</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleCreateShopping} className="space-y-4">
          <Input name="nome" placeholder="Nome do Shopping" />
          <Input name="localizacao" placeholder="Localização" />
          <Input name="observacao" placeholder="Observação" />
          <Button disabled={createShoppingLoading} type="submit">
            Salvar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
