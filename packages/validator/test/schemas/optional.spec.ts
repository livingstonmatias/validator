import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ValidationError } from '@/errors.js'
import { string } from '@/schemas/string.js'
import { object } from '@/schemas/object.js'

describe('optional schema method:', () => {
    describe('string parse method:', () => {
        it('should return undefined when the input is undefined', () => {
            const schema = string().optional()
            const result = schema.parse(undefined)
            assert.equal(result, undefined)
        })

        it('should throw when the input is not undefined or string', () => {
            assert.throws(() => string().optional().parse(10))
            assert.throws(() => string().optional().parse({}))
            assert.throws(() => string().optional().parse([]))
            assert.throws(() => string().optional().parse(null))
            assert.throws(() => string().optional().parse(false))
        })
    })

    describe('string safeParse method:', () => {
        it('should return success with undefined for optional strings', () => {
            const schema = string().optional()
            const result = schema.safeParse(undefined)
            assert.deepEqual(result, {
                success: true,
                data: undefined
            })
        })

        it('should return a ValidationError for invalid optional string values', () => {
            const schema = string().optional()
            const result = schema.safeParse(null)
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
        it('should return undefined when the input is undefined', () => {
            const schema = object({}).optional()
            const result = schema.parse(undefined)
            assert.equal(result, undefined)
        })

        it('should throw when the input is not an object or undefined', () => {
            assert.throws(() => object({}).optional().parse(''), ValidationError)
            assert.throws(() => object({}).optional().parse(10), ValidationError)
            assert.throws(() => object({}).optional().parse([]), ValidationError)
            assert.throws(() => object({}).optional().parse(null), ValidationError)
            assert.throws(() => object({}).optional().parse(false), ValidationError)
        })
    })

    describe('object safeParse method:', () => {
        it('should return success with undefined when given undefined', () => {
            const schema = object({}).optional()
            const result = schema.safeParse(undefined)
            assert.deepEqual(result, {
                success: true,
                data: undefined
            })
        })

        it('should fail when parsed with an invalid type', () => {
            const schema = object({}).optional()
            const result = schema.safeParse('')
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

        it('should succeed when parsed with an empty object', () => {
            const schema = object({}).optional()
            const result = schema.safeParse({})
            assert.equal(result.success, true)

            if (result.success) {
                assert.deepEqual(result.data, {})
            }
        })
    })
})