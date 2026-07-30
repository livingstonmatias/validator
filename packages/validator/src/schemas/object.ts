import { BaseSchema, type ShapeSchema, type InferShape, OptionalSchema} from '@/core.js'
import { ValidationError } from '@/errors.js'
import type { ValidationIssue } from '@/types.js'

export class ObjectSchema<T extends ShapeSchema> extends BaseSchema<InferShape<T>> {
    constructor(private readonly shapes: T) {
        super()
    }

    parse(value: unknown): InferShape<T> {
        if (Array.isArray(value) || typeof value !== 'object' || value === null) {
            throw new ValidationError([
                {
                    expected: 'object',
                    code: 'invalid_type',
                    path: [],
                    message: 'Invalid input: expected object',
                }
            ]) satisfies ValidationError
        }

        const input = value as Record<string, unknown>
        const data = {} as Record<string, unknown>
        const issues: ValidationIssue[] = []

        for (const [key, shape] of Object.entries(this.shapes)) {
            try {
                const prop = shape.parse(input[key])
                if(prop){
                    data[key] = prop
                }
            } catch (error) {
                if (error instanceof ValidationError) {
                    issues.push(
                        ...error.issues.map(issue => ({
                            ...issue,
                            path: [key, ...issue.path],
                        }))
                    )
                    continue
                }
                throw error
            }
        }

        if (issues.length) throw new ValidationError(issues)
        return data as InferShape<T>
    }
}

export const object = <T extends ShapeSchema>(shapes: T) => new ObjectSchema(shapes)
