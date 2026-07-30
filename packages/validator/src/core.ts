import type { SafeParseResult } from '@/types.js'
import type { Prettify, NonUndefined } from '@/utils.js'
import { ValidationError } from '@/errors.js'

export abstract class BaseSchema<T> {
    abstract parse(value: unknown): T
    safeParse(value: unknown): SafeParseResult<T> {
        try {
            const data = this.parse(value)
            return {
                success: true,
                data
            }
        } catch (error) {
            if (error instanceof ValidationError) {
                return {
                    success: false,
                    error
                }
            }
            throw error
        }
    }

    optional(): OptionalSchema<T> {
        return new OptionalSchema<T>(this)
    }

    default(value: unknown):DefaultValue<T>{
        return new DefaultValue(this, value) as DefaultValue<T>
    }
}

export class OptionalSchema<T> extends BaseSchema<T | undefined> {
    constructor(private originalSchema: BaseSchema<T>) {
        super()
    }

    parse(value: unknown): T | undefined {
        if (typeof value === 'undefined') return undefined
        return this.originalSchema.parse(value)
    }

    override optional(): this {
        return this
    }
}

export class DefaultValue<T> extends BaseSchema<T> {
    constructor(private originalSchema: BaseSchema<T>, private readonly defaultValue: T) {
        super()
    }

    parse(value: unknown): T {
        if (typeof value === 'undefined'){
            return this.originalSchema.parse(this.defaultValue)
        }
        return this.originalSchema.parse(value)
    }
}
export type ShapeSchema = Record<string, BaseSchema<unknown>>

export type Infer<T> = T extends BaseSchema<infer U> ? U : never

type ShapeRequired<T> = { [K in keyof T as T[K] extends OptionalSchema<unknown> ? never : K]: NonUndefined<Infer<T[K]>> }

type ShapeOptional<T> = { [K in keyof T as T[K] extends OptionalSchema<unknown> ? K : never]?: NonUndefined<Infer<T[K]>> }

export type InferShape<T extends ShapeSchema> = Prettify<ShapeRequired<T> & ShapeOptional<T>>


