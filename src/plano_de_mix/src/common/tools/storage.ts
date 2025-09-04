class StorageStringItem {
  private key: string;
  private storage: Storage;

  constructor(key: string, storageType: "local" | "session") {
    this.key = key;
    this.storage = storageType === "local" ? localStorage : sessionStorage;
  }

  // Método para obter o item do armazenamento
  get(): string | null {
    return this.storage.getItem(this.key);
  }

  // Método para definir o item no armazenamento
  set(value: string): void {
    this.storage.setItem(this.key, value);
  }

  // Método para remover o item do armazenamento
  remove(): void {
    this.storage.removeItem(this.key);
  }
}

export { StorageStringItem };
