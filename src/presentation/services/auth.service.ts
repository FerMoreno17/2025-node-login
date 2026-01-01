import { UserModel } from "../../data";
import {
  CustomError,
  LoginUserDto,
  RegisterUserDto,
  UserEntity,
} from "../../domain";
import { BcryptAdapter } from "../../helpers";

export class AuthService {
  constructor() {}

  public async registerUser(regiterUserDto: RegisterUserDto) {
    const existUser = await UserModel.findOne({ email: regiterUserDto.email });
    if (existUser) throw CustomError.badRequest("Email already exist");

    try {
      const newUSer = new UserModel(regiterUserDto);
      newUSer.password = BcryptAdapter.hashTransform(regiterUserDto.password);
      await newUSer.save();
      const { password, ...userData } = UserEntity.fromObject(newUSer);
      return { user: userData, token: "ABC" };
    } catch (error) {
      throw CustomError.internalServerError(`${error}`);
    }
  }

  public async loginUser(loginUserDto: LoginUserDto) {
    const userFound = await UserModel.findOne({ email: loginUserDto.email });
    if (!userFound) throw CustomError.badRequest("User not found");

    const isMatch = BcryptAdapter.compare(
      loginUserDto.password,
      userFound.password
    );

    if (!isMatch) throw CustomError.badRequest("Password is not valid");

    const { password, ...userData } = UserEntity.fromObject(userFound);

    try {
      return {
        user: userData,
        token: "ABC",
      };
    } catch (error) {}
  }
}
