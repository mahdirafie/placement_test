import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateCommentDto {
    @IsNumber()
    @IsNotEmpty()
    pid: number;

    @IsString()
    @IsNotEmpty()
    content: string;
}
