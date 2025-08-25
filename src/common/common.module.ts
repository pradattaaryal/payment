import { Module } from '@nestjs/common/decorators';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
 
import configs from './configs';
import { ENUM_APP_ENVIRONMENT } from './constants/app.constant';
import { DatabaseModule } from './database/database.module';
import { DebuggerModule } from './debugger/debugger.module';
import { ErrorModule } from './error/error.module';
import { HelperModule } from './helper/helper.module';
 
import { RequestModule } from './request/request.module';
import { ResponseModule } from './response/response.module';
 

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: configs,
      envFilePath: ['.env'],
      validationSchema: Joi.object({
        APP_ENV: Joi.string()
          .valid(...Object.values(ENUM_APP_ENVIRONMENT))
          .default(ENUM_APP_ENVIRONMENT.DEVELOPMENT)
          .required(),
        APP_EMAIL: Joi.string().required(),
        IMG_MAX_FILE_SIZE: Joi.string().required(),
        MAX_FILE_COUNT: Joi.number().required(),
        AWS_CREDENTIAL_KEY: Joi.string().required(),
        AWS_CREDENTIAL_SECRET: Joi.string().required(),
        AWS_S3_BUCKET: Joi.string().required(),
        AWS_ASSET_URL: Joi.string().required(),
        MAX_REQUEST_HIT: Joi.number().required(),
        MAX_REQUEST_HIT_EXPIRATION_TIME_IN_MILLI_SECONDS:
          Joi.number().required(),
        PASSWORD_MAX_REQUEST_LIMIT: Joi.number().required(),
        HTTP_HOST: Joi.string().required(),
        HTTP_PORT: Joi.number().required(),
        REDIS_HOST: Joi.string().required(),
        REDIS_PORT: Joi.string().required(),
        WORKER_IDLE_TIMEOUT_MILLISECONDS: Joi.number().required(),
        WORKER_MAX_THREADS: Joi.number().required(),
        WORKER_MIN_THREADS: Joi.number().required(),
        EMAIL_VERIFICATION_TOKEN_EXPIRED_IN_SECONDS: Joi.string().required(),
        EMAIL_VERIFICATION_TOKEN_SECRET_KEY: Joi.string().required(),
        SENTRY_DSN: Joi.string().required(),
        GOOGLE_CLIENT_ID: Joi.string().required(),
        GOOGLE_CLIENT_SECRET: Joi.string().required(),
        GOOGLE_CALL_BACK_URL: Joi.string().required(),
        FRONT_END_BASE_URL: Joi.string().required(),
      }),
      validationOptions: {
        allowUnknown: true,
        abortEarly: true,
      },
    }),
    DatabaseModule,
    RequestModule,
    ResponseModule,
    ErrorModule,
  
    HelperModule,
    DebuggerModule,
 
  ],
})
export class CommonModule {}
