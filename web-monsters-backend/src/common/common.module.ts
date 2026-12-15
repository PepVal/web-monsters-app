import { Module } from '@nestjs/common';

import { QueryPaginatorService } from './services/query-paginator.service.js';

@Module({
  providers: [QueryPaginatorService],
  exports: [QueryPaginatorService],
})
export class CommonModule {}
