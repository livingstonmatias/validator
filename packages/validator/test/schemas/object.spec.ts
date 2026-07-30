import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ValidationError } from '@/errors.js'
import { object } from '@/schemas/object.js'
import { string } from '@/schemas/string.js'

describe('object schema method:', () => {
    describe('parse method:', () => {
        it('should successfully parse an empty object', () => {
            const result = object({}).parse({})
            assert.deepStrictEqual(result, {})
        })

        it('should throw error when parsing non-object primitive', () => {
            assert.throws(() => object({}).parse(''), ValidationError)
            assert.throws(() => object({}).parse(null), ValidationError)
        })

        it('should strip unknown keys by default', () => {
            const schema = object({ name: string() })
            const result = schema.parse({ name: 'john', extraKey: 123 })

            assert.deepStrictEqual(result, { name: 'john' })
        })

        it('should fail when a required key is missing', () => {
            const schema = object({ name: string() })

            assert.throws(() => schema.parse({}), ValidationError)
        })
    })

    describe('safeParse method:', () => {
        it('should successfully parse an empty object', () => {
            const result = object({}).safeParse({})

            assert.deepStrictEqual(result, {
                success: true,
                data: {}
            })
        })

        it('should return an error when the input is not an object', () => {
            const result = object({}).safeParse('')

            assert.strictEqual(result.success, false)

            if (!result.success) {
                assert.deepStrictEqual(result.error.issues, [
                    {
                        expected: 'object',
                        code: 'invalid_type',
                        path: [],
                        message: 'Invalid input: expected object',
                    }
                ])
            }
        })
    })

    describe('string chaining from parse method:', () => {
        it('should successfully validate and parse a valid object', () => {
            const schema = object({
                name: string().max(5),
                password: string().min(8)
            })

            const result = schema.parse({
                name: 'john',
                password: 'admin123'
            })

            assert.deepStrictEqual(result, {
                name: 'john',
                password: 'admin123'
            })
        })

        it('should throw when parsing invalid object data', () => {
            const schema = object({
                name: string().max(5),
                password: string().min(8)
            })

            assert.throws(() => {
                schema.parse({
                    name: 'john doe',
                    password: 12345678
                })
            }, ValidationError)
        })
    })

    describe('string chaining from safeParse method:', () => {
        it('should capture correct path and length in error for nested schemas', () => {
            const schema = object({
                profile: object({
                    avatarUrl: string().min(5)
                })
            })

            const result = schema.safeParse({
                profile: {
                    avatarUrl: 123
                }
            })

            assert.strictEqual(result.success, false)

            if (!result.success) {
                const issue = result.error.issues.at(-1)
                assert.strictEqual(issue?.path.length, 2)
                assert.deepStrictEqual(issue?.path, ['profile', 'avatarUrl'])
            }
        })
    })
})