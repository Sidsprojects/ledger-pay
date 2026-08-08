import {
  IsEmail,
  IsString,
  Min,
  MinLength,
} from "class-validator";

export class CreateUserDTO {

    @MinLength(2)
    @IsString()     
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8, {message: "The password must be atleast 8 charectors long"})
    password: string;
}