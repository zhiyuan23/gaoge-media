import { Module } from '@nestjs/common'

import { ArticleModule } from './modules/article/article.module'
import { HealthModule } from './modules/health/health.module'

@Module({
  imports: [HealthModule, ArticleModule],
})
export class AppModule {}
