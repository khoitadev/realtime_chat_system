import { ArrayMaxSize, IsArray, IsUUID } from 'class-validator';

export class LookupUsersDto {
  @IsArray()
  @ArrayMaxSize(50)
  @IsUUID('4', { each: true })
  ids!: string[];
}
