import path from 'node:path';
import { expect } from 'vitest';
import jestOpenApi from 'jest-openapi';

const globalWithExpect = globalThis as unknown as { expect: unknown };

globalWithExpect.expect = expect;

jestOpenApi(path.join(process.cwd(), 'bundledApi.yaml'));

globalWithExpect.expect = undefined;
