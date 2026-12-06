import { IsEmail, IsNotEmpty } from "class-validator";

export class ResendDto{
    @IsEmail()
    email: string;
}