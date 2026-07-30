import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ValidationError } from '@/errors.js'
import { string } from '@/schemas/string.js'

describe('string schema method:', () => {
    describe('parse method:', () => {
        it('should return the same string', () => {
            const result = string().parse('Hello World!')
            assert.strictEqual(result, 'Hello World!')
        })

        it('should allow empty string', () => {
            assert.strictEqual(string().parse(''), '')
        })

        it('should throw an exception for non-string values', () => {
            assert.throws(() => string().parse(1), ValidationError)
            assert.throws(() => string().parse(null), ValidationError)
            assert.throws(() => string().parse(undefined), ValidationError)
            assert.throws(() => string().parse(true), ValidationError)
        })
    })

    describe('safeParse method:', () => {
        it('should return success data', () => {
            const result = string().safeParse('Hello World!')
            assert.deepStrictEqual(result, {
                success: true,
                data: 'Hello World!'
            })
        })

        it('should return error data', () => {
            const result = string().safeParse(1)
            assert.strictEqual(result.success, false)

            if (!result.success) {
                assert.ok(result.error instanceof ValidationError)

                assert.deepStrictEqual(result.error.issues, [
                    {
                        expected: 'string',
                        code: 'invalid_type',
                        path: [],
                        message: 'Invalid input: expected string'
                    }
                ])
            }
        })
    })

    describe('min chaining for parse method:', () => {
        it('should return the same string if it has at least 5 characters', () => {
            const result = string().min(5).parse('Hello World!')
            assert.strictEqual(result, 'Hello World!')
        })

        it('should pass on exact minimum boundary length', () => {
            assert.strictEqual(string().min(5).parse('12345'), '12345')
        })

        it('should throw for strings shorter than 13 characters', () => {
            assert.throws(() => string().min(13).parse('Hello World!'), ValidationError)
            assert.throws(() => string().min(1).parse(''), ValidationError)
        })
    })

    describe('min chaining for safeParse method:', () => {
        it('should return the same string if it has at least 5 characters', () => {
            const result = string().min(5).safeParse('Hello World!')

            assert.deepStrictEqual(result, {
                success: true,
                data: 'Hello World!'
            })
        })

        it('should return an error for strings shorter than 13 characters', () => {
            const result = string().min(13).safeParse('Hello World!')
            assert.strictEqual(result.success, false)

            if (!result.success) {
                assert.ok(result.error instanceof ValidationError)

                assert.deepStrictEqual(result.error.issues, [
                    {
                        code: 'too_small',
                        path: [],
                        message: `String must contain at least 13 characters`,
                    }
                ])
            }
        })
    })

    describe('max chaining for parse method:', () => {
        it('should return the same string if it has at most 12 characters', () => {
            const result = string().max(12).parse('Hello World!')
            assert.strictEqual(result, 'Hello World!')
        })

        it('should pass on exact maximum boundary length', () => {
            assert.strictEqual(string().max(5).parse('12345'), '12345')
        })

        it('should throw for strings longer than 5 characters', () => {
            assert.throws(() => string().max(5).parse('Hello World!'), ValidationError)
        })
    })

    describe('max chaining for safeParse method:', () => {
        it('should return the same string if it has at most 12 characters', () => {
            const result = string().max(12).safeParse('Hello World!')

            assert.deepStrictEqual(result, {
                success: true,
                data: 'Hello World!'
            })
        })

        it('should return an error for strings longer than 5 characters', () => {
            const result = string().max(5).safeParse('Hello World!')
            assert.strictEqual(result.success, false)

            if (!result.success) {
                assert.ok(result.error instanceof ValidationError)

                assert.deepStrictEqual(result.error.issues, [
                    {
                        code: 'too_big',
                        path: [],
                        message: `String must contain at most 5 characters`,
                    }
                ])
            }
        })
    })

    describe('min, max chaining for parse method:', () => {
        it('should parse a string that satisfies all chained validations', () => {
            const result = string().min(5).max(12).parse('Hello World!')
            assert.strictEqual(result, 'Hello World!')
        })

        it('should throw when a chained validation fails', () => {
            assert.throws(() => string().min(5).max(5).parse('Hello World!'), ValidationError)
        })
    })

    describe('min, max chaining for safeParse method:', () => {
        it('should return success data when all chained validations pass', () => {
            const result = string().min(5).max(12).safeParse('Hello World!')

            assert.deepStrictEqual(result, {
                success: true,
                data: 'Hello World!'
            })
        })

        it('should return error when string is too short in a chained schema', () => {
            const result = string().min(5).max(12).safeParse('Hi')

            assert.strictEqual(result.success, false)
            if (!result.success) {
                assert.strictEqual(result.error.issues.length, 1)
                assert.strictEqual(result.error.issues[0]?.code, 'too_small')
            }
        })

        it('should return error when string is too long in a chained schema', () => {
            const result = string().min(5).max(12).safeParse('This string is too long')

            assert.strictEqual(result.success, false)
            if (!result.success) {
                assert.strictEqual(result.error.issues.length, 1)
                assert.strictEqual(result.error.issues[0]?.code, 'too_big')
            }
        })
    })
})