
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model MessageStat
 * 
 */
export type MessageStat = $Result.DefaultSelection<Prisma.$MessageStatPayload>
/**
 * Model ReadStat
 * 
 */
export type ReadStat = $Result.DefaultSelection<Prisma.$ReadStatPayload>
/**
 * Model RoomDailyStat
 * 
 */
export type RoomDailyStat = $Result.DefaultSelection<Prisma.$RoomDailyStatPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more MessageStats
 * const messageStats = await prisma.messageStat.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more MessageStats
   * const messageStats = await prisma.messageStat.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.messageStat`: Exposes CRUD operations for the **MessageStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MessageStats
    * const messageStats = await prisma.messageStat.findMany()
    * ```
    */
  get messageStat(): Prisma.MessageStatDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.readStat`: Exposes CRUD operations for the **ReadStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ReadStats
    * const readStats = await prisma.readStat.findMany()
    * ```
    */
  get readStat(): Prisma.ReadStatDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.roomDailyStat`: Exposes CRUD operations for the **RoomDailyStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RoomDailyStats
    * const roomDailyStats = await prisma.roomDailyStat.findMany()
    * ```
    */
  get roomDailyStat(): Prisma.RoomDailyStatDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    MessageStat: 'MessageStat',
    ReadStat: 'ReadStat',
    RoomDailyStat: 'RoomDailyStat'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "messageStat" | "readStat" | "roomDailyStat"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      MessageStat: {
        payload: Prisma.$MessageStatPayload<ExtArgs>
        fields: Prisma.MessageStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MessageStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MessageStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>
          }
          findFirst: {
            args: Prisma.MessageStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MessageStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>
          }
          findMany: {
            args: Prisma.MessageStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>[]
          }
          create: {
            args: Prisma.MessageStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>
          }
          createMany: {
            args: Prisma.MessageStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MessageStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>[]
          }
          delete: {
            args: Prisma.MessageStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>
          }
          update: {
            args: Prisma.MessageStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>
          }
          deleteMany: {
            args: Prisma.MessageStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MessageStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MessageStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>[]
          }
          upsert: {
            args: Prisma.MessageStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageStatPayload>
          }
          aggregate: {
            args: Prisma.MessageStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMessageStat>
          }
          groupBy: {
            args: Prisma.MessageStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<MessageStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.MessageStatCountArgs<ExtArgs>
            result: $Utils.Optional<MessageStatCountAggregateOutputType> | number
          }
        }
      }
      ReadStat: {
        payload: Prisma.$ReadStatPayload<ExtArgs>
        fields: Prisma.ReadStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReadStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReadStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>
          }
          findFirst: {
            args: Prisma.ReadStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReadStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>
          }
          findMany: {
            args: Prisma.ReadStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>[]
          }
          create: {
            args: Prisma.ReadStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>
          }
          createMany: {
            args: Prisma.ReadStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReadStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>[]
          }
          delete: {
            args: Prisma.ReadStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>
          }
          update: {
            args: Prisma.ReadStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>
          }
          deleteMany: {
            args: Prisma.ReadStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReadStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReadStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>[]
          }
          upsert: {
            args: Prisma.ReadStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReadStatPayload>
          }
          aggregate: {
            args: Prisma.ReadStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReadStat>
          }
          groupBy: {
            args: Prisma.ReadStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReadStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReadStatCountArgs<ExtArgs>
            result: $Utils.Optional<ReadStatCountAggregateOutputType> | number
          }
        }
      }
      RoomDailyStat: {
        payload: Prisma.$RoomDailyStatPayload<ExtArgs>
        fields: Prisma.RoomDailyStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoomDailyStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoomDailyStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>
          }
          findFirst: {
            args: Prisma.RoomDailyStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoomDailyStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>
          }
          findMany: {
            args: Prisma.RoomDailyStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>[]
          }
          create: {
            args: Prisma.RoomDailyStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>
          }
          createMany: {
            args: Prisma.RoomDailyStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoomDailyStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>[]
          }
          delete: {
            args: Prisma.RoomDailyStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>
          }
          update: {
            args: Prisma.RoomDailyStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>
          }
          deleteMany: {
            args: Prisma.RoomDailyStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoomDailyStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoomDailyStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>[]
          }
          upsert: {
            args: Prisma.RoomDailyStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomDailyStatPayload>
          }
          aggregate: {
            args: Prisma.RoomDailyStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoomDailyStat>
          }
          groupBy: {
            args: Prisma.RoomDailyStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoomDailyStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoomDailyStatCountArgs<ExtArgs>
            result: $Utils.Optional<RoomDailyStatCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    messageStat?: MessageStatOmit
    readStat?: ReadStatOmit
    roomDailyStat?: RoomDailyStatOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model MessageStat
   */

  export type AggregateMessageStat = {
    _count: MessageStatCountAggregateOutputType | null
    _min: MessageStatMinAggregateOutputType | null
    _max: MessageStatMaxAggregateOutputType | null
  }

  export type MessageStatMinAggregateOutputType = {
    id: string | null
    roomId: string | null
    messageId: string | null
    senderId: string | null
    createdAt: Date | null
  }

  export type MessageStatMaxAggregateOutputType = {
    id: string | null
    roomId: string | null
    messageId: string | null
    senderId: string | null
    createdAt: Date | null
  }

  export type MessageStatCountAggregateOutputType = {
    id: number
    roomId: number
    messageId: number
    senderId: number
    createdAt: number
    _all: number
  }


  export type MessageStatMinAggregateInputType = {
    id?: true
    roomId?: true
    messageId?: true
    senderId?: true
    createdAt?: true
  }

  export type MessageStatMaxAggregateInputType = {
    id?: true
    roomId?: true
    messageId?: true
    senderId?: true
    createdAt?: true
  }

  export type MessageStatCountAggregateInputType = {
    id?: true
    roomId?: true
    messageId?: true
    senderId?: true
    createdAt?: true
    _all?: true
  }

  export type MessageStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MessageStat to aggregate.
     */
    where?: MessageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageStats to fetch.
     */
    orderBy?: MessageStatOrderByWithRelationInput | MessageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MessageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MessageStats
    **/
    _count?: true | MessageStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MessageStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MessageStatMaxAggregateInputType
  }

  export type GetMessageStatAggregateType<T extends MessageStatAggregateArgs> = {
        [P in keyof T & keyof AggregateMessageStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMessageStat[P]>
      : GetScalarType<T[P], AggregateMessageStat[P]>
  }




  export type MessageStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageStatWhereInput
    orderBy?: MessageStatOrderByWithAggregationInput | MessageStatOrderByWithAggregationInput[]
    by: MessageStatScalarFieldEnum[] | MessageStatScalarFieldEnum
    having?: MessageStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MessageStatCountAggregateInputType | true
    _min?: MessageStatMinAggregateInputType
    _max?: MessageStatMaxAggregateInputType
  }

  export type MessageStatGroupByOutputType = {
    id: string
    roomId: string
    messageId: string
    senderId: string
    createdAt: Date
    _count: MessageStatCountAggregateOutputType | null
    _min: MessageStatMinAggregateOutputType | null
    _max: MessageStatMaxAggregateOutputType | null
  }

  type GetMessageStatGroupByPayload<T extends MessageStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MessageStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MessageStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MessageStatGroupByOutputType[P]>
            : GetScalarType<T[P], MessageStatGroupByOutputType[P]>
        }
      >
    >


  export type MessageStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    messageId?: boolean
    senderId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["messageStat"]>

  export type MessageStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    messageId?: boolean
    senderId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["messageStat"]>

  export type MessageStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    messageId?: boolean
    senderId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["messageStat"]>

  export type MessageStatSelectScalar = {
    id?: boolean
    roomId?: boolean
    messageId?: boolean
    senderId?: boolean
    createdAt?: boolean
  }

  export type MessageStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roomId" | "messageId" | "senderId" | "createdAt", ExtArgs["result"]["messageStat"]>

  export type $MessageStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MessageStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      roomId: string
      messageId: string
      senderId: string
      createdAt: Date
    }, ExtArgs["result"]["messageStat"]>
    composites: {}
  }

  type MessageStatGetPayload<S extends boolean | null | undefined | MessageStatDefaultArgs> = $Result.GetResult<Prisma.$MessageStatPayload, S>

  type MessageStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MessageStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MessageStatCountAggregateInputType | true
    }

  export interface MessageStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MessageStat'], meta: { name: 'MessageStat' } }
    /**
     * Find zero or one MessageStat that matches the filter.
     * @param {MessageStatFindUniqueArgs} args - Arguments to find a MessageStat
     * @example
     * // Get one MessageStat
     * const messageStat = await prisma.messageStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MessageStatFindUniqueArgs>(args: SelectSubset<T, MessageStatFindUniqueArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MessageStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MessageStatFindUniqueOrThrowArgs} args - Arguments to find a MessageStat
     * @example
     * // Get one MessageStat
     * const messageStat = await prisma.messageStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MessageStatFindUniqueOrThrowArgs>(args: SelectSubset<T, MessageStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MessageStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatFindFirstArgs} args - Arguments to find a MessageStat
     * @example
     * // Get one MessageStat
     * const messageStat = await prisma.messageStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MessageStatFindFirstArgs>(args?: SelectSubset<T, MessageStatFindFirstArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MessageStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatFindFirstOrThrowArgs} args - Arguments to find a MessageStat
     * @example
     * // Get one MessageStat
     * const messageStat = await prisma.messageStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MessageStatFindFirstOrThrowArgs>(args?: SelectSubset<T, MessageStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MessageStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MessageStats
     * const messageStats = await prisma.messageStat.findMany()
     * 
     * // Get first 10 MessageStats
     * const messageStats = await prisma.messageStat.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const messageStatWithIdOnly = await prisma.messageStat.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MessageStatFindManyArgs>(args?: SelectSubset<T, MessageStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MessageStat.
     * @param {MessageStatCreateArgs} args - Arguments to create a MessageStat.
     * @example
     * // Create one MessageStat
     * const MessageStat = await prisma.messageStat.create({
     *   data: {
     *     // ... data to create a MessageStat
     *   }
     * })
     * 
     */
    create<T extends MessageStatCreateArgs>(args: SelectSubset<T, MessageStatCreateArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MessageStats.
     * @param {MessageStatCreateManyArgs} args - Arguments to create many MessageStats.
     * @example
     * // Create many MessageStats
     * const messageStat = await prisma.messageStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MessageStatCreateManyArgs>(args?: SelectSubset<T, MessageStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MessageStats and returns the data saved in the database.
     * @param {MessageStatCreateManyAndReturnArgs} args - Arguments to create many MessageStats.
     * @example
     * // Create many MessageStats
     * const messageStat = await prisma.messageStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MessageStats and only return the `id`
     * const messageStatWithIdOnly = await prisma.messageStat.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MessageStatCreateManyAndReturnArgs>(args?: SelectSubset<T, MessageStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MessageStat.
     * @param {MessageStatDeleteArgs} args - Arguments to delete one MessageStat.
     * @example
     * // Delete one MessageStat
     * const MessageStat = await prisma.messageStat.delete({
     *   where: {
     *     // ... filter to delete one MessageStat
     *   }
     * })
     * 
     */
    delete<T extends MessageStatDeleteArgs>(args: SelectSubset<T, MessageStatDeleteArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MessageStat.
     * @param {MessageStatUpdateArgs} args - Arguments to update one MessageStat.
     * @example
     * // Update one MessageStat
     * const messageStat = await prisma.messageStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MessageStatUpdateArgs>(args: SelectSubset<T, MessageStatUpdateArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MessageStats.
     * @param {MessageStatDeleteManyArgs} args - Arguments to filter MessageStats to delete.
     * @example
     * // Delete a few MessageStats
     * const { count } = await prisma.messageStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MessageStatDeleteManyArgs>(args?: SelectSubset<T, MessageStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MessageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MessageStats
     * const messageStat = await prisma.messageStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MessageStatUpdateManyArgs>(args: SelectSubset<T, MessageStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MessageStats and returns the data updated in the database.
     * @param {MessageStatUpdateManyAndReturnArgs} args - Arguments to update many MessageStats.
     * @example
     * // Update many MessageStats
     * const messageStat = await prisma.messageStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MessageStats and only return the `id`
     * const messageStatWithIdOnly = await prisma.messageStat.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MessageStatUpdateManyAndReturnArgs>(args: SelectSubset<T, MessageStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MessageStat.
     * @param {MessageStatUpsertArgs} args - Arguments to update or create a MessageStat.
     * @example
     * // Update or create a MessageStat
     * const messageStat = await prisma.messageStat.upsert({
     *   create: {
     *     // ... data to create a MessageStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MessageStat we want to update
     *   }
     * })
     */
    upsert<T extends MessageStatUpsertArgs>(args: SelectSubset<T, MessageStatUpsertArgs<ExtArgs>>): Prisma__MessageStatClient<$Result.GetResult<Prisma.$MessageStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MessageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatCountArgs} args - Arguments to filter MessageStats to count.
     * @example
     * // Count the number of MessageStats
     * const count = await prisma.messageStat.count({
     *   where: {
     *     // ... the filter for the MessageStats we want to count
     *   }
     * })
    **/
    count<T extends MessageStatCountArgs>(
      args?: Subset<T, MessageStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MessageStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MessageStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MessageStatAggregateArgs>(args: Subset<T, MessageStatAggregateArgs>): Prisma.PrismaPromise<GetMessageStatAggregateType<T>>

    /**
     * Group by MessageStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MessageStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MessageStatGroupByArgs['orderBy'] }
        : { orderBy?: MessageStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MessageStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessageStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MessageStat model
   */
  readonly fields: MessageStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MessageStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MessageStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MessageStat model
   */
  interface MessageStatFieldRefs {
    readonly id: FieldRef<"MessageStat", 'String'>
    readonly roomId: FieldRef<"MessageStat", 'String'>
    readonly messageId: FieldRef<"MessageStat", 'String'>
    readonly senderId: FieldRef<"MessageStat", 'String'>
    readonly createdAt: FieldRef<"MessageStat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MessageStat findUnique
   */
  export type MessageStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * Filter, which MessageStat to fetch.
     */
    where: MessageStatWhereUniqueInput
  }

  /**
   * MessageStat findUniqueOrThrow
   */
  export type MessageStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * Filter, which MessageStat to fetch.
     */
    where: MessageStatWhereUniqueInput
  }

  /**
   * MessageStat findFirst
   */
  export type MessageStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * Filter, which MessageStat to fetch.
     */
    where?: MessageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageStats to fetch.
     */
    orderBy?: MessageStatOrderByWithRelationInput | MessageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MessageStats.
     */
    cursor?: MessageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MessageStats.
     */
    distinct?: MessageStatScalarFieldEnum | MessageStatScalarFieldEnum[]
  }

  /**
   * MessageStat findFirstOrThrow
   */
  export type MessageStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * Filter, which MessageStat to fetch.
     */
    where?: MessageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageStats to fetch.
     */
    orderBy?: MessageStatOrderByWithRelationInput | MessageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MessageStats.
     */
    cursor?: MessageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MessageStats.
     */
    distinct?: MessageStatScalarFieldEnum | MessageStatScalarFieldEnum[]
  }

  /**
   * MessageStat findMany
   */
  export type MessageStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * Filter, which MessageStats to fetch.
     */
    where?: MessageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageStats to fetch.
     */
    orderBy?: MessageStatOrderByWithRelationInput | MessageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MessageStats.
     */
    cursor?: MessageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageStats.
     */
    skip?: number
    distinct?: MessageStatScalarFieldEnum | MessageStatScalarFieldEnum[]
  }

  /**
   * MessageStat create
   */
  export type MessageStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * The data needed to create a MessageStat.
     */
    data: XOR<MessageStatCreateInput, MessageStatUncheckedCreateInput>
  }

  /**
   * MessageStat createMany
   */
  export type MessageStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MessageStats.
     */
    data: MessageStatCreateManyInput | MessageStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MessageStat createManyAndReturn
   */
  export type MessageStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * The data used to create many MessageStats.
     */
    data: MessageStatCreateManyInput | MessageStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MessageStat update
   */
  export type MessageStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * The data needed to update a MessageStat.
     */
    data: XOR<MessageStatUpdateInput, MessageStatUncheckedUpdateInput>
    /**
     * Choose, which MessageStat to update.
     */
    where: MessageStatWhereUniqueInput
  }

  /**
   * MessageStat updateMany
   */
  export type MessageStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MessageStats.
     */
    data: XOR<MessageStatUpdateManyMutationInput, MessageStatUncheckedUpdateManyInput>
    /**
     * Filter which MessageStats to update
     */
    where?: MessageStatWhereInput
    /**
     * Limit how many MessageStats to update.
     */
    limit?: number
  }

  /**
   * MessageStat updateManyAndReturn
   */
  export type MessageStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * The data used to update MessageStats.
     */
    data: XOR<MessageStatUpdateManyMutationInput, MessageStatUncheckedUpdateManyInput>
    /**
     * Filter which MessageStats to update
     */
    where?: MessageStatWhereInput
    /**
     * Limit how many MessageStats to update.
     */
    limit?: number
  }

  /**
   * MessageStat upsert
   */
  export type MessageStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * The filter to search for the MessageStat to update in case it exists.
     */
    where: MessageStatWhereUniqueInput
    /**
     * In case the MessageStat found by the `where` argument doesn't exist, create a new MessageStat with this data.
     */
    create: XOR<MessageStatCreateInput, MessageStatUncheckedCreateInput>
    /**
     * In case the MessageStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MessageStatUpdateInput, MessageStatUncheckedUpdateInput>
  }

  /**
   * MessageStat delete
   */
  export type MessageStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
    /**
     * Filter which MessageStat to delete.
     */
    where: MessageStatWhereUniqueInput
  }

  /**
   * MessageStat deleteMany
   */
  export type MessageStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MessageStats to delete
     */
    where?: MessageStatWhereInput
    /**
     * Limit how many MessageStats to delete.
     */
    limit?: number
  }

  /**
   * MessageStat without action
   */
  export type MessageStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageStat
     */
    select?: MessageStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MessageStat
     */
    omit?: MessageStatOmit<ExtArgs> | null
  }


  /**
   * Model ReadStat
   */

  export type AggregateReadStat = {
    _count: ReadStatCountAggregateOutputType | null
    _min: ReadStatMinAggregateOutputType | null
    _max: ReadStatMaxAggregateOutputType | null
  }

  export type ReadStatMinAggregateOutputType = {
    id: string | null
    messageId: string | null
    userId: string | null
    readAt: Date | null
  }

  export type ReadStatMaxAggregateOutputType = {
    id: string | null
    messageId: string | null
    userId: string | null
    readAt: Date | null
  }

  export type ReadStatCountAggregateOutputType = {
    id: number
    messageId: number
    userId: number
    readAt: number
    _all: number
  }


  export type ReadStatMinAggregateInputType = {
    id?: true
    messageId?: true
    userId?: true
    readAt?: true
  }

  export type ReadStatMaxAggregateInputType = {
    id?: true
    messageId?: true
    userId?: true
    readAt?: true
  }

  export type ReadStatCountAggregateInputType = {
    id?: true
    messageId?: true
    userId?: true
    readAt?: true
    _all?: true
  }

  export type ReadStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReadStat to aggregate.
     */
    where?: ReadStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReadStats to fetch.
     */
    orderBy?: ReadStatOrderByWithRelationInput | ReadStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReadStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReadStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReadStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ReadStats
    **/
    _count?: true | ReadStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReadStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReadStatMaxAggregateInputType
  }

  export type GetReadStatAggregateType<T extends ReadStatAggregateArgs> = {
        [P in keyof T & keyof AggregateReadStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReadStat[P]>
      : GetScalarType<T[P], AggregateReadStat[P]>
  }




  export type ReadStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReadStatWhereInput
    orderBy?: ReadStatOrderByWithAggregationInput | ReadStatOrderByWithAggregationInput[]
    by: ReadStatScalarFieldEnum[] | ReadStatScalarFieldEnum
    having?: ReadStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReadStatCountAggregateInputType | true
    _min?: ReadStatMinAggregateInputType
    _max?: ReadStatMaxAggregateInputType
  }

  export type ReadStatGroupByOutputType = {
    id: string
    messageId: string
    userId: string
    readAt: Date
    _count: ReadStatCountAggregateOutputType | null
    _min: ReadStatMinAggregateOutputType | null
    _max: ReadStatMaxAggregateOutputType | null
  }

  type GetReadStatGroupByPayload<T extends ReadStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReadStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReadStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReadStatGroupByOutputType[P]>
            : GetScalarType<T[P], ReadStatGroupByOutputType[P]>
        }
      >
    >


  export type ReadStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    messageId?: boolean
    userId?: boolean
    readAt?: boolean
  }, ExtArgs["result"]["readStat"]>

  export type ReadStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    messageId?: boolean
    userId?: boolean
    readAt?: boolean
  }, ExtArgs["result"]["readStat"]>

  export type ReadStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    messageId?: boolean
    userId?: boolean
    readAt?: boolean
  }, ExtArgs["result"]["readStat"]>

  export type ReadStatSelectScalar = {
    id?: boolean
    messageId?: boolean
    userId?: boolean
    readAt?: boolean
  }

  export type ReadStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "messageId" | "userId" | "readAt", ExtArgs["result"]["readStat"]>

  export type $ReadStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ReadStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      messageId: string
      userId: string
      readAt: Date
    }, ExtArgs["result"]["readStat"]>
    composites: {}
  }

  type ReadStatGetPayload<S extends boolean | null | undefined | ReadStatDefaultArgs> = $Result.GetResult<Prisma.$ReadStatPayload, S>

  type ReadStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReadStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReadStatCountAggregateInputType | true
    }

  export interface ReadStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ReadStat'], meta: { name: 'ReadStat' } }
    /**
     * Find zero or one ReadStat that matches the filter.
     * @param {ReadStatFindUniqueArgs} args - Arguments to find a ReadStat
     * @example
     * // Get one ReadStat
     * const readStat = await prisma.readStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReadStatFindUniqueArgs>(args: SelectSubset<T, ReadStatFindUniqueArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ReadStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReadStatFindUniqueOrThrowArgs} args - Arguments to find a ReadStat
     * @example
     * // Get one ReadStat
     * const readStat = await prisma.readStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReadStatFindUniqueOrThrowArgs>(args: SelectSubset<T, ReadStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReadStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatFindFirstArgs} args - Arguments to find a ReadStat
     * @example
     * // Get one ReadStat
     * const readStat = await prisma.readStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReadStatFindFirstArgs>(args?: SelectSubset<T, ReadStatFindFirstArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReadStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatFindFirstOrThrowArgs} args - Arguments to find a ReadStat
     * @example
     * // Get one ReadStat
     * const readStat = await prisma.readStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReadStatFindFirstOrThrowArgs>(args?: SelectSubset<T, ReadStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ReadStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ReadStats
     * const readStats = await prisma.readStat.findMany()
     * 
     * // Get first 10 ReadStats
     * const readStats = await prisma.readStat.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const readStatWithIdOnly = await prisma.readStat.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReadStatFindManyArgs>(args?: SelectSubset<T, ReadStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ReadStat.
     * @param {ReadStatCreateArgs} args - Arguments to create a ReadStat.
     * @example
     * // Create one ReadStat
     * const ReadStat = await prisma.readStat.create({
     *   data: {
     *     // ... data to create a ReadStat
     *   }
     * })
     * 
     */
    create<T extends ReadStatCreateArgs>(args: SelectSubset<T, ReadStatCreateArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ReadStats.
     * @param {ReadStatCreateManyArgs} args - Arguments to create many ReadStats.
     * @example
     * // Create many ReadStats
     * const readStat = await prisma.readStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReadStatCreateManyArgs>(args?: SelectSubset<T, ReadStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ReadStats and returns the data saved in the database.
     * @param {ReadStatCreateManyAndReturnArgs} args - Arguments to create many ReadStats.
     * @example
     * // Create many ReadStats
     * const readStat = await prisma.readStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ReadStats and only return the `id`
     * const readStatWithIdOnly = await prisma.readStat.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReadStatCreateManyAndReturnArgs>(args?: SelectSubset<T, ReadStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ReadStat.
     * @param {ReadStatDeleteArgs} args - Arguments to delete one ReadStat.
     * @example
     * // Delete one ReadStat
     * const ReadStat = await prisma.readStat.delete({
     *   where: {
     *     // ... filter to delete one ReadStat
     *   }
     * })
     * 
     */
    delete<T extends ReadStatDeleteArgs>(args: SelectSubset<T, ReadStatDeleteArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ReadStat.
     * @param {ReadStatUpdateArgs} args - Arguments to update one ReadStat.
     * @example
     * // Update one ReadStat
     * const readStat = await prisma.readStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReadStatUpdateArgs>(args: SelectSubset<T, ReadStatUpdateArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ReadStats.
     * @param {ReadStatDeleteManyArgs} args - Arguments to filter ReadStats to delete.
     * @example
     * // Delete a few ReadStats
     * const { count } = await prisma.readStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReadStatDeleteManyArgs>(args?: SelectSubset<T, ReadStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReadStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ReadStats
     * const readStat = await prisma.readStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReadStatUpdateManyArgs>(args: SelectSubset<T, ReadStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReadStats and returns the data updated in the database.
     * @param {ReadStatUpdateManyAndReturnArgs} args - Arguments to update many ReadStats.
     * @example
     * // Update many ReadStats
     * const readStat = await prisma.readStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ReadStats and only return the `id`
     * const readStatWithIdOnly = await prisma.readStat.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ReadStatUpdateManyAndReturnArgs>(args: SelectSubset<T, ReadStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ReadStat.
     * @param {ReadStatUpsertArgs} args - Arguments to update or create a ReadStat.
     * @example
     * // Update or create a ReadStat
     * const readStat = await prisma.readStat.upsert({
     *   create: {
     *     // ... data to create a ReadStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ReadStat we want to update
     *   }
     * })
     */
    upsert<T extends ReadStatUpsertArgs>(args: SelectSubset<T, ReadStatUpsertArgs<ExtArgs>>): Prisma__ReadStatClient<$Result.GetResult<Prisma.$ReadStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ReadStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatCountArgs} args - Arguments to filter ReadStats to count.
     * @example
     * // Count the number of ReadStats
     * const count = await prisma.readStat.count({
     *   where: {
     *     // ... the filter for the ReadStats we want to count
     *   }
     * })
    **/
    count<T extends ReadStatCountArgs>(
      args?: Subset<T, ReadStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReadStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ReadStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReadStatAggregateArgs>(args: Subset<T, ReadStatAggregateArgs>): Prisma.PrismaPromise<GetReadStatAggregateType<T>>

    /**
     * Group by ReadStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReadStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReadStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReadStatGroupByArgs['orderBy'] }
        : { orderBy?: ReadStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReadStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReadStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ReadStat model
   */
  readonly fields: ReadStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ReadStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReadStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ReadStat model
   */
  interface ReadStatFieldRefs {
    readonly id: FieldRef<"ReadStat", 'String'>
    readonly messageId: FieldRef<"ReadStat", 'String'>
    readonly userId: FieldRef<"ReadStat", 'String'>
    readonly readAt: FieldRef<"ReadStat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ReadStat findUnique
   */
  export type ReadStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * Filter, which ReadStat to fetch.
     */
    where: ReadStatWhereUniqueInput
  }

  /**
   * ReadStat findUniqueOrThrow
   */
  export type ReadStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * Filter, which ReadStat to fetch.
     */
    where: ReadStatWhereUniqueInput
  }

  /**
   * ReadStat findFirst
   */
  export type ReadStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * Filter, which ReadStat to fetch.
     */
    where?: ReadStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReadStats to fetch.
     */
    orderBy?: ReadStatOrderByWithRelationInput | ReadStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReadStats.
     */
    cursor?: ReadStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReadStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReadStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReadStats.
     */
    distinct?: ReadStatScalarFieldEnum | ReadStatScalarFieldEnum[]
  }

  /**
   * ReadStat findFirstOrThrow
   */
  export type ReadStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * Filter, which ReadStat to fetch.
     */
    where?: ReadStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReadStats to fetch.
     */
    orderBy?: ReadStatOrderByWithRelationInput | ReadStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReadStats.
     */
    cursor?: ReadStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReadStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReadStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReadStats.
     */
    distinct?: ReadStatScalarFieldEnum | ReadStatScalarFieldEnum[]
  }

  /**
   * ReadStat findMany
   */
  export type ReadStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * Filter, which ReadStats to fetch.
     */
    where?: ReadStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReadStats to fetch.
     */
    orderBy?: ReadStatOrderByWithRelationInput | ReadStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ReadStats.
     */
    cursor?: ReadStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReadStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReadStats.
     */
    skip?: number
    distinct?: ReadStatScalarFieldEnum | ReadStatScalarFieldEnum[]
  }

  /**
   * ReadStat create
   */
  export type ReadStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * The data needed to create a ReadStat.
     */
    data: XOR<ReadStatCreateInput, ReadStatUncheckedCreateInput>
  }

  /**
   * ReadStat createMany
   */
  export type ReadStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ReadStats.
     */
    data: ReadStatCreateManyInput | ReadStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReadStat createManyAndReturn
   */
  export type ReadStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * The data used to create many ReadStats.
     */
    data: ReadStatCreateManyInput | ReadStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReadStat update
   */
  export type ReadStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * The data needed to update a ReadStat.
     */
    data: XOR<ReadStatUpdateInput, ReadStatUncheckedUpdateInput>
    /**
     * Choose, which ReadStat to update.
     */
    where: ReadStatWhereUniqueInput
  }

  /**
   * ReadStat updateMany
   */
  export type ReadStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ReadStats.
     */
    data: XOR<ReadStatUpdateManyMutationInput, ReadStatUncheckedUpdateManyInput>
    /**
     * Filter which ReadStats to update
     */
    where?: ReadStatWhereInput
    /**
     * Limit how many ReadStats to update.
     */
    limit?: number
  }

  /**
   * ReadStat updateManyAndReturn
   */
  export type ReadStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * The data used to update ReadStats.
     */
    data: XOR<ReadStatUpdateManyMutationInput, ReadStatUncheckedUpdateManyInput>
    /**
     * Filter which ReadStats to update
     */
    where?: ReadStatWhereInput
    /**
     * Limit how many ReadStats to update.
     */
    limit?: number
  }

  /**
   * ReadStat upsert
   */
  export type ReadStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * The filter to search for the ReadStat to update in case it exists.
     */
    where: ReadStatWhereUniqueInput
    /**
     * In case the ReadStat found by the `where` argument doesn't exist, create a new ReadStat with this data.
     */
    create: XOR<ReadStatCreateInput, ReadStatUncheckedCreateInput>
    /**
     * In case the ReadStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReadStatUpdateInput, ReadStatUncheckedUpdateInput>
  }

  /**
   * ReadStat delete
   */
  export type ReadStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
    /**
     * Filter which ReadStat to delete.
     */
    where: ReadStatWhereUniqueInput
  }

  /**
   * ReadStat deleteMany
   */
  export type ReadStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReadStats to delete
     */
    where?: ReadStatWhereInput
    /**
     * Limit how many ReadStats to delete.
     */
    limit?: number
  }

  /**
   * ReadStat without action
   */
  export type ReadStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReadStat
     */
    select?: ReadStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReadStat
     */
    omit?: ReadStatOmit<ExtArgs> | null
  }


  /**
   * Model RoomDailyStat
   */

  export type AggregateRoomDailyStat = {
    _count: RoomDailyStatCountAggregateOutputType | null
    _avg: RoomDailyStatAvgAggregateOutputType | null
    _sum: RoomDailyStatSumAggregateOutputType | null
    _min: RoomDailyStatMinAggregateOutputType | null
    _max: RoomDailyStatMaxAggregateOutputType | null
  }

  export type RoomDailyStatAvgAggregateOutputType = {
    messageCount: number | null
  }

  export type RoomDailyStatSumAggregateOutputType = {
    messageCount: number | null
  }

  export type RoomDailyStatMinAggregateOutputType = {
    id: string | null
    roomId: string | null
    date: Date | null
    messageCount: number | null
  }

  export type RoomDailyStatMaxAggregateOutputType = {
    id: string | null
    roomId: string | null
    date: Date | null
    messageCount: number | null
  }

  export type RoomDailyStatCountAggregateOutputType = {
    id: number
    roomId: number
    date: number
    messageCount: number
    _all: number
  }


  export type RoomDailyStatAvgAggregateInputType = {
    messageCount?: true
  }

  export type RoomDailyStatSumAggregateInputType = {
    messageCount?: true
  }

  export type RoomDailyStatMinAggregateInputType = {
    id?: true
    roomId?: true
    date?: true
    messageCount?: true
  }

  export type RoomDailyStatMaxAggregateInputType = {
    id?: true
    roomId?: true
    date?: true
    messageCount?: true
  }

  export type RoomDailyStatCountAggregateInputType = {
    id?: true
    roomId?: true
    date?: true
    messageCount?: true
    _all?: true
  }

  export type RoomDailyStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RoomDailyStat to aggregate.
     */
    where?: RoomDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomDailyStats to fetch.
     */
    orderBy?: RoomDailyStatOrderByWithRelationInput | RoomDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoomDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomDailyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RoomDailyStats
    **/
    _count?: true | RoomDailyStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoomDailyStatAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoomDailyStatSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoomDailyStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoomDailyStatMaxAggregateInputType
  }

  export type GetRoomDailyStatAggregateType<T extends RoomDailyStatAggregateArgs> = {
        [P in keyof T & keyof AggregateRoomDailyStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoomDailyStat[P]>
      : GetScalarType<T[P], AggregateRoomDailyStat[P]>
  }




  export type RoomDailyStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomDailyStatWhereInput
    orderBy?: RoomDailyStatOrderByWithAggregationInput | RoomDailyStatOrderByWithAggregationInput[]
    by: RoomDailyStatScalarFieldEnum[] | RoomDailyStatScalarFieldEnum
    having?: RoomDailyStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoomDailyStatCountAggregateInputType | true
    _avg?: RoomDailyStatAvgAggregateInputType
    _sum?: RoomDailyStatSumAggregateInputType
    _min?: RoomDailyStatMinAggregateInputType
    _max?: RoomDailyStatMaxAggregateInputType
  }

  export type RoomDailyStatGroupByOutputType = {
    id: string
    roomId: string
    date: Date
    messageCount: number
    _count: RoomDailyStatCountAggregateOutputType | null
    _avg: RoomDailyStatAvgAggregateOutputType | null
    _sum: RoomDailyStatSumAggregateOutputType | null
    _min: RoomDailyStatMinAggregateOutputType | null
    _max: RoomDailyStatMaxAggregateOutputType | null
  }

  type GetRoomDailyStatGroupByPayload<T extends RoomDailyStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoomDailyStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoomDailyStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoomDailyStatGroupByOutputType[P]>
            : GetScalarType<T[P], RoomDailyStatGroupByOutputType[P]>
        }
      >
    >


  export type RoomDailyStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    date?: boolean
    messageCount?: boolean
  }, ExtArgs["result"]["roomDailyStat"]>

  export type RoomDailyStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    date?: boolean
    messageCount?: boolean
  }, ExtArgs["result"]["roomDailyStat"]>

  export type RoomDailyStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    date?: boolean
    messageCount?: boolean
  }, ExtArgs["result"]["roomDailyStat"]>

  export type RoomDailyStatSelectScalar = {
    id?: boolean
    roomId?: boolean
    date?: boolean
    messageCount?: boolean
  }

  export type RoomDailyStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roomId" | "date" | "messageCount", ExtArgs["result"]["roomDailyStat"]>

  export type $RoomDailyStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RoomDailyStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      roomId: string
      date: Date
      messageCount: number
    }, ExtArgs["result"]["roomDailyStat"]>
    composites: {}
  }

  type RoomDailyStatGetPayload<S extends boolean | null | undefined | RoomDailyStatDefaultArgs> = $Result.GetResult<Prisma.$RoomDailyStatPayload, S>

  type RoomDailyStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoomDailyStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoomDailyStatCountAggregateInputType | true
    }

  export interface RoomDailyStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RoomDailyStat'], meta: { name: 'RoomDailyStat' } }
    /**
     * Find zero or one RoomDailyStat that matches the filter.
     * @param {RoomDailyStatFindUniqueArgs} args - Arguments to find a RoomDailyStat
     * @example
     * // Get one RoomDailyStat
     * const roomDailyStat = await prisma.roomDailyStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoomDailyStatFindUniqueArgs>(args: SelectSubset<T, RoomDailyStatFindUniqueArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RoomDailyStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoomDailyStatFindUniqueOrThrowArgs} args - Arguments to find a RoomDailyStat
     * @example
     * // Get one RoomDailyStat
     * const roomDailyStat = await prisma.roomDailyStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoomDailyStatFindUniqueOrThrowArgs>(args: SelectSubset<T, RoomDailyStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RoomDailyStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatFindFirstArgs} args - Arguments to find a RoomDailyStat
     * @example
     * // Get one RoomDailyStat
     * const roomDailyStat = await prisma.roomDailyStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoomDailyStatFindFirstArgs>(args?: SelectSubset<T, RoomDailyStatFindFirstArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RoomDailyStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatFindFirstOrThrowArgs} args - Arguments to find a RoomDailyStat
     * @example
     * // Get one RoomDailyStat
     * const roomDailyStat = await prisma.roomDailyStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoomDailyStatFindFirstOrThrowArgs>(args?: SelectSubset<T, RoomDailyStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RoomDailyStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RoomDailyStats
     * const roomDailyStats = await prisma.roomDailyStat.findMany()
     * 
     * // Get first 10 RoomDailyStats
     * const roomDailyStats = await prisma.roomDailyStat.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roomDailyStatWithIdOnly = await prisma.roomDailyStat.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoomDailyStatFindManyArgs>(args?: SelectSubset<T, RoomDailyStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RoomDailyStat.
     * @param {RoomDailyStatCreateArgs} args - Arguments to create a RoomDailyStat.
     * @example
     * // Create one RoomDailyStat
     * const RoomDailyStat = await prisma.roomDailyStat.create({
     *   data: {
     *     // ... data to create a RoomDailyStat
     *   }
     * })
     * 
     */
    create<T extends RoomDailyStatCreateArgs>(args: SelectSubset<T, RoomDailyStatCreateArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RoomDailyStats.
     * @param {RoomDailyStatCreateManyArgs} args - Arguments to create many RoomDailyStats.
     * @example
     * // Create many RoomDailyStats
     * const roomDailyStat = await prisma.roomDailyStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoomDailyStatCreateManyArgs>(args?: SelectSubset<T, RoomDailyStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RoomDailyStats and returns the data saved in the database.
     * @param {RoomDailyStatCreateManyAndReturnArgs} args - Arguments to create many RoomDailyStats.
     * @example
     * // Create many RoomDailyStats
     * const roomDailyStat = await prisma.roomDailyStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RoomDailyStats and only return the `id`
     * const roomDailyStatWithIdOnly = await prisma.roomDailyStat.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoomDailyStatCreateManyAndReturnArgs>(args?: SelectSubset<T, RoomDailyStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RoomDailyStat.
     * @param {RoomDailyStatDeleteArgs} args - Arguments to delete one RoomDailyStat.
     * @example
     * // Delete one RoomDailyStat
     * const RoomDailyStat = await prisma.roomDailyStat.delete({
     *   where: {
     *     // ... filter to delete one RoomDailyStat
     *   }
     * })
     * 
     */
    delete<T extends RoomDailyStatDeleteArgs>(args: SelectSubset<T, RoomDailyStatDeleteArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RoomDailyStat.
     * @param {RoomDailyStatUpdateArgs} args - Arguments to update one RoomDailyStat.
     * @example
     * // Update one RoomDailyStat
     * const roomDailyStat = await prisma.roomDailyStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoomDailyStatUpdateArgs>(args: SelectSubset<T, RoomDailyStatUpdateArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RoomDailyStats.
     * @param {RoomDailyStatDeleteManyArgs} args - Arguments to filter RoomDailyStats to delete.
     * @example
     * // Delete a few RoomDailyStats
     * const { count } = await prisma.roomDailyStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoomDailyStatDeleteManyArgs>(args?: SelectSubset<T, RoomDailyStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RoomDailyStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RoomDailyStats
     * const roomDailyStat = await prisma.roomDailyStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoomDailyStatUpdateManyArgs>(args: SelectSubset<T, RoomDailyStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RoomDailyStats and returns the data updated in the database.
     * @param {RoomDailyStatUpdateManyAndReturnArgs} args - Arguments to update many RoomDailyStats.
     * @example
     * // Update many RoomDailyStats
     * const roomDailyStat = await prisma.roomDailyStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RoomDailyStats and only return the `id`
     * const roomDailyStatWithIdOnly = await prisma.roomDailyStat.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RoomDailyStatUpdateManyAndReturnArgs>(args: SelectSubset<T, RoomDailyStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RoomDailyStat.
     * @param {RoomDailyStatUpsertArgs} args - Arguments to update or create a RoomDailyStat.
     * @example
     * // Update or create a RoomDailyStat
     * const roomDailyStat = await prisma.roomDailyStat.upsert({
     *   create: {
     *     // ... data to create a RoomDailyStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RoomDailyStat we want to update
     *   }
     * })
     */
    upsert<T extends RoomDailyStatUpsertArgs>(args: SelectSubset<T, RoomDailyStatUpsertArgs<ExtArgs>>): Prisma__RoomDailyStatClient<$Result.GetResult<Prisma.$RoomDailyStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RoomDailyStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatCountArgs} args - Arguments to filter RoomDailyStats to count.
     * @example
     * // Count the number of RoomDailyStats
     * const count = await prisma.roomDailyStat.count({
     *   where: {
     *     // ... the filter for the RoomDailyStats we want to count
     *   }
     * })
    **/
    count<T extends RoomDailyStatCountArgs>(
      args?: Subset<T, RoomDailyStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoomDailyStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RoomDailyStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoomDailyStatAggregateArgs>(args: Subset<T, RoomDailyStatAggregateArgs>): Prisma.PrismaPromise<GetRoomDailyStatAggregateType<T>>

    /**
     * Group by RoomDailyStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomDailyStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoomDailyStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoomDailyStatGroupByArgs['orderBy'] }
        : { orderBy?: RoomDailyStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoomDailyStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomDailyStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RoomDailyStat model
   */
  readonly fields: RoomDailyStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RoomDailyStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoomDailyStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RoomDailyStat model
   */
  interface RoomDailyStatFieldRefs {
    readonly id: FieldRef<"RoomDailyStat", 'String'>
    readonly roomId: FieldRef<"RoomDailyStat", 'String'>
    readonly date: FieldRef<"RoomDailyStat", 'DateTime'>
    readonly messageCount: FieldRef<"RoomDailyStat", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * RoomDailyStat findUnique
   */
  export type RoomDailyStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which RoomDailyStat to fetch.
     */
    where: RoomDailyStatWhereUniqueInput
  }

  /**
   * RoomDailyStat findUniqueOrThrow
   */
  export type RoomDailyStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which RoomDailyStat to fetch.
     */
    where: RoomDailyStatWhereUniqueInput
  }

  /**
   * RoomDailyStat findFirst
   */
  export type RoomDailyStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which RoomDailyStat to fetch.
     */
    where?: RoomDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomDailyStats to fetch.
     */
    orderBy?: RoomDailyStatOrderByWithRelationInput | RoomDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RoomDailyStats.
     */
    cursor?: RoomDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomDailyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RoomDailyStats.
     */
    distinct?: RoomDailyStatScalarFieldEnum | RoomDailyStatScalarFieldEnum[]
  }

  /**
   * RoomDailyStat findFirstOrThrow
   */
  export type RoomDailyStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which RoomDailyStat to fetch.
     */
    where?: RoomDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomDailyStats to fetch.
     */
    orderBy?: RoomDailyStatOrderByWithRelationInput | RoomDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RoomDailyStats.
     */
    cursor?: RoomDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomDailyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RoomDailyStats.
     */
    distinct?: RoomDailyStatScalarFieldEnum | RoomDailyStatScalarFieldEnum[]
  }

  /**
   * RoomDailyStat findMany
   */
  export type RoomDailyStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which RoomDailyStats to fetch.
     */
    where?: RoomDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomDailyStats to fetch.
     */
    orderBy?: RoomDailyStatOrderByWithRelationInput | RoomDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RoomDailyStats.
     */
    cursor?: RoomDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomDailyStats.
     */
    skip?: number
    distinct?: RoomDailyStatScalarFieldEnum | RoomDailyStatScalarFieldEnum[]
  }

  /**
   * RoomDailyStat create
   */
  export type RoomDailyStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * The data needed to create a RoomDailyStat.
     */
    data: XOR<RoomDailyStatCreateInput, RoomDailyStatUncheckedCreateInput>
  }

  /**
   * RoomDailyStat createMany
   */
  export type RoomDailyStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RoomDailyStats.
     */
    data: RoomDailyStatCreateManyInput | RoomDailyStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RoomDailyStat createManyAndReturn
   */
  export type RoomDailyStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * The data used to create many RoomDailyStats.
     */
    data: RoomDailyStatCreateManyInput | RoomDailyStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RoomDailyStat update
   */
  export type RoomDailyStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * The data needed to update a RoomDailyStat.
     */
    data: XOR<RoomDailyStatUpdateInput, RoomDailyStatUncheckedUpdateInput>
    /**
     * Choose, which RoomDailyStat to update.
     */
    where: RoomDailyStatWhereUniqueInput
  }

  /**
   * RoomDailyStat updateMany
   */
  export type RoomDailyStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RoomDailyStats.
     */
    data: XOR<RoomDailyStatUpdateManyMutationInput, RoomDailyStatUncheckedUpdateManyInput>
    /**
     * Filter which RoomDailyStats to update
     */
    where?: RoomDailyStatWhereInput
    /**
     * Limit how many RoomDailyStats to update.
     */
    limit?: number
  }

  /**
   * RoomDailyStat updateManyAndReturn
   */
  export type RoomDailyStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * The data used to update RoomDailyStats.
     */
    data: XOR<RoomDailyStatUpdateManyMutationInput, RoomDailyStatUncheckedUpdateManyInput>
    /**
     * Filter which RoomDailyStats to update
     */
    where?: RoomDailyStatWhereInput
    /**
     * Limit how many RoomDailyStats to update.
     */
    limit?: number
  }

  /**
   * RoomDailyStat upsert
   */
  export type RoomDailyStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * The filter to search for the RoomDailyStat to update in case it exists.
     */
    where: RoomDailyStatWhereUniqueInput
    /**
     * In case the RoomDailyStat found by the `where` argument doesn't exist, create a new RoomDailyStat with this data.
     */
    create: XOR<RoomDailyStatCreateInput, RoomDailyStatUncheckedCreateInput>
    /**
     * In case the RoomDailyStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoomDailyStatUpdateInput, RoomDailyStatUncheckedUpdateInput>
  }

  /**
   * RoomDailyStat delete
   */
  export type RoomDailyStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
    /**
     * Filter which RoomDailyStat to delete.
     */
    where: RoomDailyStatWhereUniqueInput
  }

  /**
   * RoomDailyStat deleteMany
   */
  export type RoomDailyStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RoomDailyStats to delete
     */
    where?: RoomDailyStatWhereInput
    /**
     * Limit how many RoomDailyStats to delete.
     */
    limit?: number
  }

  /**
   * RoomDailyStat without action
   */
  export type RoomDailyStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomDailyStat
     */
    select?: RoomDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomDailyStat
     */
    omit?: RoomDailyStatOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const MessageStatScalarFieldEnum: {
    id: 'id',
    roomId: 'roomId',
    messageId: 'messageId',
    senderId: 'senderId',
    createdAt: 'createdAt'
  };

  export type MessageStatScalarFieldEnum = (typeof MessageStatScalarFieldEnum)[keyof typeof MessageStatScalarFieldEnum]


  export const ReadStatScalarFieldEnum: {
    id: 'id',
    messageId: 'messageId',
    userId: 'userId',
    readAt: 'readAt'
  };

  export type ReadStatScalarFieldEnum = (typeof ReadStatScalarFieldEnum)[keyof typeof ReadStatScalarFieldEnum]


  export const RoomDailyStatScalarFieldEnum: {
    id: 'id',
    roomId: 'roomId',
    date: 'date',
    messageCount: 'messageCount'
  };

  export type RoomDailyStatScalarFieldEnum = (typeof RoomDailyStatScalarFieldEnum)[keyof typeof RoomDailyStatScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type MessageStatWhereInput = {
    AND?: MessageStatWhereInput | MessageStatWhereInput[]
    OR?: MessageStatWhereInput[]
    NOT?: MessageStatWhereInput | MessageStatWhereInput[]
    id?: StringFilter<"MessageStat"> | string
    roomId?: StringFilter<"MessageStat"> | string
    messageId?: StringFilter<"MessageStat"> | string
    senderId?: StringFilter<"MessageStat"> | string
    createdAt?: DateTimeFilter<"MessageStat"> | Date | string
  }

  export type MessageStatOrderByWithRelationInput = {
    id?: SortOrder
    roomId?: SortOrder
    messageId?: SortOrder
    senderId?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageStatWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    messageId?: string
    AND?: MessageStatWhereInput | MessageStatWhereInput[]
    OR?: MessageStatWhereInput[]
    NOT?: MessageStatWhereInput | MessageStatWhereInput[]
    roomId?: StringFilter<"MessageStat"> | string
    senderId?: StringFilter<"MessageStat"> | string
    createdAt?: DateTimeFilter<"MessageStat"> | Date | string
  }, "id" | "messageId">

  export type MessageStatOrderByWithAggregationInput = {
    id?: SortOrder
    roomId?: SortOrder
    messageId?: SortOrder
    senderId?: SortOrder
    createdAt?: SortOrder
    _count?: MessageStatCountOrderByAggregateInput
    _max?: MessageStatMaxOrderByAggregateInput
    _min?: MessageStatMinOrderByAggregateInput
  }

  export type MessageStatScalarWhereWithAggregatesInput = {
    AND?: MessageStatScalarWhereWithAggregatesInput | MessageStatScalarWhereWithAggregatesInput[]
    OR?: MessageStatScalarWhereWithAggregatesInput[]
    NOT?: MessageStatScalarWhereWithAggregatesInput | MessageStatScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MessageStat"> | string
    roomId?: StringWithAggregatesFilter<"MessageStat"> | string
    messageId?: StringWithAggregatesFilter<"MessageStat"> | string
    senderId?: StringWithAggregatesFilter<"MessageStat"> | string
    createdAt?: DateTimeWithAggregatesFilter<"MessageStat"> | Date | string
  }

  export type ReadStatWhereInput = {
    AND?: ReadStatWhereInput | ReadStatWhereInput[]
    OR?: ReadStatWhereInput[]
    NOT?: ReadStatWhereInput | ReadStatWhereInput[]
    id?: StringFilter<"ReadStat"> | string
    messageId?: StringFilter<"ReadStat"> | string
    userId?: StringFilter<"ReadStat"> | string
    readAt?: DateTimeFilter<"ReadStat"> | Date | string
  }

  export type ReadStatOrderByWithRelationInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    readAt?: SortOrder
  }

  export type ReadStatWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    messageId_userId?: ReadStatMessageIdUserIdCompoundUniqueInput
    AND?: ReadStatWhereInput | ReadStatWhereInput[]
    OR?: ReadStatWhereInput[]
    NOT?: ReadStatWhereInput | ReadStatWhereInput[]
    messageId?: StringFilter<"ReadStat"> | string
    userId?: StringFilter<"ReadStat"> | string
    readAt?: DateTimeFilter<"ReadStat"> | Date | string
  }, "id" | "messageId_userId">

  export type ReadStatOrderByWithAggregationInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    readAt?: SortOrder
    _count?: ReadStatCountOrderByAggregateInput
    _max?: ReadStatMaxOrderByAggregateInput
    _min?: ReadStatMinOrderByAggregateInput
  }

  export type ReadStatScalarWhereWithAggregatesInput = {
    AND?: ReadStatScalarWhereWithAggregatesInput | ReadStatScalarWhereWithAggregatesInput[]
    OR?: ReadStatScalarWhereWithAggregatesInput[]
    NOT?: ReadStatScalarWhereWithAggregatesInput | ReadStatScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ReadStat"> | string
    messageId?: StringWithAggregatesFilter<"ReadStat"> | string
    userId?: StringWithAggregatesFilter<"ReadStat"> | string
    readAt?: DateTimeWithAggregatesFilter<"ReadStat"> | Date | string
  }

  export type RoomDailyStatWhereInput = {
    AND?: RoomDailyStatWhereInput | RoomDailyStatWhereInput[]
    OR?: RoomDailyStatWhereInput[]
    NOT?: RoomDailyStatWhereInput | RoomDailyStatWhereInput[]
    id?: StringFilter<"RoomDailyStat"> | string
    roomId?: StringFilter<"RoomDailyStat"> | string
    date?: DateTimeFilter<"RoomDailyStat"> | Date | string
    messageCount?: IntFilter<"RoomDailyStat"> | number
  }

  export type RoomDailyStatOrderByWithRelationInput = {
    id?: SortOrder
    roomId?: SortOrder
    date?: SortOrder
    messageCount?: SortOrder
  }

  export type RoomDailyStatWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    roomId_date?: RoomDailyStatRoomIdDateCompoundUniqueInput
    AND?: RoomDailyStatWhereInput | RoomDailyStatWhereInput[]
    OR?: RoomDailyStatWhereInput[]
    NOT?: RoomDailyStatWhereInput | RoomDailyStatWhereInput[]
    roomId?: StringFilter<"RoomDailyStat"> | string
    date?: DateTimeFilter<"RoomDailyStat"> | Date | string
    messageCount?: IntFilter<"RoomDailyStat"> | number
  }, "id" | "roomId_date">

  export type RoomDailyStatOrderByWithAggregationInput = {
    id?: SortOrder
    roomId?: SortOrder
    date?: SortOrder
    messageCount?: SortOrder
    _count?: RoomDailyStatCountOrderByAggregateInput
    _avg?: RoomDailyStatAvgOrderByAggregateInput
    _max?: RoomDailyStatMaxOrderByAggregateInput
    _min?: RoomDailyStatMinOrderByAggregateInput
    _sum?: RoomDailyStatSumOrderByAggregateInput
  }

  export type RoomDailyStatScalarWhereWithAggregatesInput = {
    AND?: RoomDailyStatScalarWhereWithAggregatesInput | RoomDailyStatScalarWhereWithAggregatesInput[]
    OR?: RoomDailyStatScalarWhereWithAggregatesInput[]
    NOT?: RoomDailyStatScalarWhereWithAggregatesInput | RoomDailyStatScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RoomDailyStat"> | string
    roomId?: StringWithAggregatesFilter<"RoomDailyStat"> | string
    date?: DateTimeWithAggregatesFilter<"RoomDailyStat"> | Date | string
    messageCount?: IntWithAggregatesFilter<"RoomDailyStat"> | number
  }

  export type MessageStatCreateInput = {
    id?: string
    roomId: string
    messageId: string
    senderId: string
    createdAt: Date | string
  }

  export type MessageStatUncheckedCreateInput = {
    id?: string
    roomId: string
    messageId: string
    senderId: string
    createdAt: Date | string
  }

  export type MessageStatUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    senderId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageStatUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    senderId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageStatCreateManyInput = {
    id?: string
    roomId: string
    messageId: string
    senderId: string
    createdAt: Date | string
  }

  export type MessageStatUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    senderId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageStatUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    senderId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReadStatCreateInput = {
    id?: string
    messageId: string
    userId: string
    readAt: Date | string
  }

  export type ReadStatUncheckedCreateInput = {
    id?: string
    messageId: string
    userId: string
    readAt: Date | string
  }

  export type ReadStatUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    readAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReadStatUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    readAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReadStatCreateManyInput = {
    id?: string
    messageId: string
    userId: string
    readAt: Date | string
  }

  export type ReadStatUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    readAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReadStatUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    readAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoomDailyStatCreateInput = {
    id?: string
    roomId: string
    date: Date | string
    messageCount?: number
  }

  export type RoomDailyStatUncheckedCreateInput = {
    id?: string
    roomId: string
    date: Date | string
    messageCount?: number
  }

  export type RoomDailyStatUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
  }

  export type RoomDailyStatUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
  }

  export type RoomDailyStatCreateManyInput = {
    id?: string
    roomId: string
    date: Date | string
    messageCount?: number
  }

  export type RoomDailyStatUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
  }

  export type RoomDailyStatUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type MessageStatCountOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    messageId?: SortOrder
    senderId?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageStatMaxOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    messageId?: SortOrder
    senderId?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageStatMinOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    messageId?: SortOrder
    senderId?: SortOrder
    createdAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ReadStatMessageIdUserIdCompoundUniqueInput = {
    messageId: string
    userId: string
  }

  export type ReadStatCountOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    readAt?: SortOrder
  }

  export type ReadStatMaxOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    readAt?: SortOrder
  }

  export type ReadStatMinOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    readAt?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type RoomDailyStatRoomIdDateCompoundUniqueInput = {
    roomId: string
    date: Date | string
  }

  export type RoomDailyStatCountOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    date?: SortOrder
    messageCount?: SortOrder
  }

  export type RoomDailyStatAvgOrderByAggregateInput = {
    messageCount?: SortOrder
  }

  export type RoomDailyStatMaxOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    date?: SortOrder
    messageCount?: SortOrder
  }

  export type RoomDailyStatMinOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    date?: SortOrder
    messageCount?: SortOrder
  }

  export type RoomDailyStatSumOrderByAggregateInput = {
    messageCount?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}