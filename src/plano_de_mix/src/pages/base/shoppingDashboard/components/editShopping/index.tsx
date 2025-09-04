import useAsync from "@/common/hooks/useAsync";
import { ICreateShopping, IShopping } from "@/common/models/shopping";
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
import { Pencil } from "lucide-react";
import { useState } from "react";

interface ICreateShoppingProps {
  onSubmit: () => void;
  shoppingData?: IShopping;
}

export default function EditShopping(props: ICreateShoppingProps) {
  const [isEditingShoppingOpen, setIsEditingShoppingOpen] = useState(false);

  const { execute: editShopping, loading: editShoppingLoading } = useAsync(
    ShoppingService.edit
  );

  const isLoadingButton = editShoppingLoading || editShoppingLoading;
  async function handleEditShopping(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = Object.fromEntries(
      new FormData(e.target as HTMLFormElement).entries()
    ) as unknown as ICreateShopping;

    await editShopping(props.shoppingData?.iD_Shopping ?? 0, {
      ...formData,
      iD_Shopping: Number(props.shoppingData?.iD_Shopping),
    });

    setIsEditingShoppingOpen(false);
    props.onSubmit();
  }

  return (
    <Dialog
      open={isEditingShoppingOpen}
      onOpenChange={setIsEditingShoppingOpen}
    >
      <DialogTrigger asChild>
        <Pencil className="mr-2 text-primary-light cursor-pointer " />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar Shopping</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleEditShopping} className="space-y-4">
          <Input
            defaultValue={props.shoppingData?.nome}
            name="nome"
            placeholder="Nome do Shopping"
          />
          <Input
            defaultValue={props.shoppingData?.localizacao}
            name="localizacao"
            placeholder="Localização"
          />
          <Input
            defaultValue={props.shoppingData?.observacao}
            name="observacao"
            placeholder="Observação"
          />
          <Button disabled={isLoadingButton} type="submit">
            Editar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
