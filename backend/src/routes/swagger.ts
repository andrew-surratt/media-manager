import express, { Request, Response } from 'express';
import swaggerUi, { JsonObject } from 'swagger-ui-express';
import * as fs from 'fs';
import path from 'path';

const router = express.Router();

const isOpenApiSpec = (spec: unknown): spec is JsonObject =>
  spec !== null && typeof spec === 'object' && 'openapi' in spec;

router.get('/', (_req: Request, res: Response) => {
  const swagger: unknown = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../build/swagger.json'), {
      encoding: 'utf-8',
    }),
  );
  res.send(
    swaggerUi.generateHTML(
      isOpenApiSpec(swagger)
        ? swagger
        : {
            openapi: '3.0.0',
            info: {
              title: 'API Spec not found',
            },
          },
    ),
  );
});

export default router;
