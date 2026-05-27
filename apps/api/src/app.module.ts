import { Module } from '@nestjs/common'

import { ArticleModule } from './modules/article/article.module.js'
import { HealthModule } from './modules/health/health.module.js'

@Module({
  imports: [HealthModule, ArticleModule],
})
export class AppModule {}
