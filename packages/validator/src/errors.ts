import type { ValidationIssue } from '@/types.js'

export class ValidationError extends Error {
    readonly name = 'ValidationError'

    constructor(public readonly issues: ValidationIssue[]) {
        super('Validation failed')
    }
}