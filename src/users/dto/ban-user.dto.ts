import { ApiProperty } from '@nestjs/swagger';

export class BanUserDto {
  @ApiProperty({ example: 1, description: 'User ID' })
  readonly userId: number;
  @ApiProperty({ example: 'Banned for spamming', description: 'Ban reason' })
  readonly banReason: string;
}
