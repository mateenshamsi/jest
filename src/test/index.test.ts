import { describe, expect, it, test } from '@jest/globals';
import { Request } from 'express';


import request from 'supertest';
import { app } from '../index'; // make sure your Express app is exported from here

describe('POST /sum', () => {
    it('should return the sum of two numbers', async () => {
        const response = await request(app)
            .post('/sum')
            .send({ a: 5, b: 3 })
            .set('Accept', 'application/json');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ result: 8 });
    });

    it('should handle negative numbers', async () => {
        const response = await request(app)
            .post('/sum')
            .send({ a: -2, b: -3 })
            .set('Accept', 'application/json');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ result: -5 });
    });

    it('should handle zero', async () => {
        const response = await request(app)
            .post('/sum')
            .send({ a: 0, b: 5 })
            .set('Accept', 'application/json');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ result: 5 });
    });

});
