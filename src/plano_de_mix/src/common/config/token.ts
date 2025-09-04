import { StorageStringItem } from "../tools/storage";

const accessTokenStorageItem = new StorageStringItem("access-token", "local");
const refreshTokenStorageItem = new StorageStringItem("refresh-token", "local");
const resetPasswordTokenStorageItem = new StorageStringItem(
  "reset-password-token",
  "session"
);

const authTokens = {
  access: accessTokenStorageItem,
  refresh: refreshTokenStorageItem,
  resetPasswordToken: resetPasswordTokenStorageItem,
};

export default authTokens;
