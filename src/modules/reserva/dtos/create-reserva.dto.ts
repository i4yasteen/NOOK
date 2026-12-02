import { IsInt, IsNotEmpty } from "class-validator";
import { Type } from "class-transformer";

export class CreateReservaDto {
    @IsNotEmpty({ message: 'Selecione um livro' })
    @Type(() => Number)
    @IsInt({ message: 'Livro inválido' })
    livroId!: number;
}
