import { Controller } from '@nestjs/common';
import { DataBaseService } from './dataBase.service';

@Controller('data-base')
export class DataBaseController {
  constructor(private readonly dataBaseService: DataBaseService) {}
}
