import { compareSync, genSaltSync, hashSync } from "bcryptjs";

export class BcryptAdapter {
  constructor() {}

  public static hashTransform = (password: string) => {
    const salt = genSaltSync();
    return hashSync(password, salt);
  };

  public static compare = (password: string, passwordHashed: string) => {
    return compareSync(password, passwordHashed);
  };
}
