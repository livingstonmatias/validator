import { ValidationError } from '@/errors.js'
import type { Validation, ValidationIssue } from '@/types.js'
import { BaseSchema } from '@/core.js'

class StringSchema extends BaseSchema<string> {
    private validations: Validation<string>[] = []

    parse = (value: unknown): string => {
        if (typeof value !== 'string') {
            throw new ValidationError([
                {
                    expected: 'string',
                    code: 'invalid_type',
                    path: [],
                    message: 'Invalid input: expected string'
                }
            ])
        }

        const issues: ValidationIssue[] = []
        for (const validation of this.validations) {
            const issue = validation.validate(value)

            if (!issue) continue
            issues.push(issue)
        }

        if (issues.length) throw new ValidationError(issues)
        return value
    }

    min(length: number) {
        this.validations.push(new MinValidation(length))
        return this
    }

    max(length: number) {
        this.validations.push(new MaxValidation(length))
        return this
    }
}

class MinValidation implements Validation<string> {
    constructor(private readonly min: number) { }

    validate(value: string) {
        if (value.length < this.min) {
            return {
                code: 'too_small',
                path: [],
                message: `String must contain at least ${this.min} characters`,
            } satisfies ValidationIssue
        }
    }
}

class MaxValidation implements Validation<string> {
    constructor(private readonly max: number) { }

    validate(value: string) {
        if (value.length > this.max) {
            return {
                code: 'too_big',
                path: [],
                message: `String must contain at most ${this.max} characters`,
            } satisfies ValidationIssue
        }
    }
}

export const string = () => new StringSchema()