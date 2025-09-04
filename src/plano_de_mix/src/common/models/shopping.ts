export interface IShopping {
  iD_Shopping: number;
  nome: string;
  localizacao: string;
  observacao: string;
}

export interface ICreateShopping {
  nome: string;
  localizacao: string;
  observacao: string;
}

export interface IEditShopping extends ICreateShopping {
  iD_Shopping: number;
}
