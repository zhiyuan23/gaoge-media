import 'reflect-metadata'

import { NestFactory } from '@nestjs/core'

import { AppModule } from './app.module.js'

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule)
  const port = Number(process.env.PORT ?? 3001)

  await app.listen(port)
  console.log(`[gaoge-news] api local: http://localhost:${port}`)
}

void bootstrap()
