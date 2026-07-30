import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ValidationError } from '@/errors.js'
import { object } from '@/schemas/object.js'
import { string } from '@/schemas/string.js'

describe('defult schema method:', () => {
    describe('string parse method:', () => {
        it('should return the default value when the input is undefined', () => {
            const result = string().default('Hello').parse(undefined)
            assert.equal(result, 'Hello')
        })

        it('should return the provided value when the input is defined', () => {
            const result = string().default('Hello').parse('Hello World!')
            assert.equal(result, 'Hello World!')
        })

        it('should throw a ValidationError for invalid input types', () => {
            assert.throws(() => string().default('Hello').parse(123), ValidationError)
        })
    })

    describe('string safeParse method:', () => {
        it('should succeed with the default value when the input is undefined', () => {
            const result = string().default('Hello').safeParse(undefined)
            assert.equal(result.success, true)
            if (result.success) {
                assert.equal(result.data, 'Hello')
            }
        })

        it('should succeed with the provided value when the input is defined', () => {
            const result = string().default('Hello').safeParse('Hello World!')
            assert.equal(result.success, true)
            if (result.success) {
                assert.equal(result.data, 'Hello World!')
            }
        })

        it('should fail for invalid input types', () => {
            const result = string().default('Hello').safeParse(123)
            assert.equal(result.success, false)
            if (!result.success) {
                assert.deepStrictEqual(result.error.issues.at(-1), {
                    expected: 'string',
                    code: 'invalid_type',
                    path: [],
                    message: 'Invalid input: expected string'
                })
            }
        })
    })

    describe('object parse method:', () => {
        it('should return the default value when the input is undefined', () => {
            const result = object({}).default({}).parse(undefined)
            assert.deepEqual(result, {})
        })

        it('should return the provided value when the input is defined', () => {
            const result = object({}).default({}).parse({})
            assert.deepEqual(result, {})
        })

        it('should throw a ValidationError for invalid input types', () => {
            assert.throws(() => object({}).default({}).parse(''), ValidationError)
            assert.throws(() => object({}).default({}).parse(123), ValidationError)
            assert.throws(() => object({}).default({}).parse([]), ValidationError)
            assert.throws(() => object({}).default({}).parse(null), ValidationError)
            assert.throws(() => object({}).default({}).parse(false), ValidationError)
        })
    })

    describe('object safeParse method:', () => {
        it('should succeed with the default value when the input is undefined', () => {
            const result = object({}).default({}).safeParse(undefined)
            assert.equal(result.success, true)

            if (result.success) {
                assert.deepEqual(result.data, {})
            }
        })

        it('should succeed with the provided value when the input is defined', () => {
            const result = object({}).default({}).safeParse({})
            assert.equal(result.success, true)

            if (result.success) {
                assert.deepEqual(result.data, {})
            }
        })

        it('should fail for invalid input types', () => {
            const result = object({}).default({}).safeParse('')
            assert.equal(result.success, false)

            if (!result.success) {
                assert.deepStrictEqual(result.error.issues.at(-1), {
                    expected: 'object',
                    code: 'invalid_type',
                    path: [],
                    message: 'Invalid input: expected object',
                })
            }
        })
    })
})
