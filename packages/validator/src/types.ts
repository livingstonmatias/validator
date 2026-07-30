import type { ValidationError } from '@/errors.js'

type StringIssueCode = 'too_small' | 'too_big'

export type ValidationIssueCode = 'invalid_type' | StringIssueCode

export type ValidationIssue = {
    expected?: string
    code: ValidationIssueCode
    path: string[]
    message: string
}

export type Validation<T> = {
    validate: (value: T) => ValidationIssue | undefined
}

export type SafeParseSuccess<T> = {
    success: true
    data: T
}

export type SafeParseError = {
    success: false
    error: ValidationError
}

export type SafeParseResult<T> = SafeParseSuccess<T> | SafeParseError
