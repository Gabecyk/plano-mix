import {
  ICreateShopping,
  IEditShopping,
  IShopping,
} from "@/common/models/shopping";
import api from "../config/api";
import { Service } from "../config/apiPublic";

const ShoppingService = {
  getAll: () => Service<Array<IShopping>>(api.get(`/Shoppings`)),

  get: (shoppingId: number) => api.get(`/Shoppings/${shoppingId}`),

  create: (request: ICreateShopping) => api.post(`/Shoppings`, request),

  delete: (shoppingId: number) => api.delete(`/Shoppings/${shoppingId}`),

  edit: (shoppingId: number, request: IEditShopping) =>
    api.put(`/Shoppings/${shoppingId}`, request),
};

export default ShoppingService;
