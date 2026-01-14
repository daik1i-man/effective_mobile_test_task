import { IsString, IsNotEmpty, IsEmail, Length } from 'class-validator';

export class RegisterDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    birth_date: string

    @IsNotEmpty()
    @IsString()
    @Length(8, 32, { message: 'Password must be between 8 and 32 characters' })
    password: string
}

export class LoginDto {
    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    password: string
}