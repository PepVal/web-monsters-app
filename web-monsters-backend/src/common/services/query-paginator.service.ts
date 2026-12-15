import { Injectable } from '@nestjs/common';
import { ObjectLiteral, Repository, SelectQueryBuilder } from 'typeorm';

/* LIMIT AND OFFSET STRATEGY INTERFACES */
export interface ILimitOffsetPaginationResult<T> {
  items: T[];
  page: number;
  limit: number;
  totalCount: number;
}

interface ILimitOffsetPaginateParams<T extends ObjectLiteral> {
  /** The repository to use for the query. */
  repository: Repository<T>;
  /** The page number to fetch. */
  page: number;
  /** The limit of items to fetch. */
  limit: number;
  /** The sort map to use for the query.
   *
   * @example
   * ```tsx
   * sortMap: { id: 'ASC' }
   * ```
   */
  sortMap?: Record<string, 'ASC' | 'DESC'>;
  /** all relationships are exposed to customQueryCallback as an alias, for example:
   * - **user:** the alias is **user**.
   * - **costAllocation:** the alias is **costAllocation**.
   * - **user.account:** the alias is **user_account**.
   *
   * TODO: check more complex relationships
   * - **user.account.roles:** the alias is **user_account_roles**.
   */
  relations?: string[];
  /** The search params to use for the query.
   *
   * @example
   * ```tsx
   * searchParams: { name: 'John' }
   * ```
   */
  searchParams?: Record<string, any>;
  /** query builder used the alias **'entity'** to refer the main entity. */
  customQueryCallback?: (queryBuilder: SelectQueryBuilder<T>) => void;
}

/* CURSOR STRATEGY INTERFACES */
export interface ICursorPaginationResult<T> {
  items: T[];
  hasNextPage: boolean;
  nextCursor: number | string;
  limit: number;
}

interface ICursorParams<T extends ObjectLiteral> {
  /** The repository to use for the query. */
  repository: Repository<T>;
  /** The limit of items to fetch. */
  limit: number;
  /** The default order to use for the query. */
  defaultOrder: { field: string; order: 'ASC' | 'DESC' };
  /** The cursor to use for the query. */
  cursor?: number | string;
  /**
   * Use a key-value object to specify sorting logic.
   *
   * @example
   * ```tsx
   * // To sort by a single field:
   * sortMap: { `entity.createdAt`: "ASC" }
   * ```
   *
   * @example
   * // To sort by a nested field:
   * sortMap: { "ships.createdAt": "DESC" }
   *
   * Key: The field name or nested field path.
   * Value: Sorting order, either "ASC" for ascending or "DESC" for descending.
   */
  sortMap?: Record<string, 'ASC' | 'DESC'>;
  /** all relationships are exposed to customQueryCallback as an alias, for example:
   * - **user:** the alias is **user**.
   * - **costAllocation:** the alias is **costAllocation**.
   * - **user.account:** the alias is **user_account**.
   *
   * More complex relations
   *
   * - **user.account.roles:** the alias is **user_account_roles**.
   * - and then you can use the alias **user_account_roles** to another relations like **user_account_roles.permissions**.
   */
  relations?: string[];
  /** The search params to use for the query.
   *
   * @example
   * ```tsx
   * searchParams: { name: 'John' }
   * ```
   */
  searchParams?: Record<string, any>;
  /** query builder used the alias **'entity'** to refer the main entity. */
  customQueryCallback?: (queryBuilder: SelectQueryBuilder<T>) => void;
}

/**
 * A service for paginating a list of data using a query builder.
 *
 * This service supports two pagination strategies:
 * - Limit and offset strategy
 * - Cursor strategy
 *
 * @author [PepVal]
 */
@Injectable()
export class QueryPaginatorService {
  /** A service that find and paginate with limit and offset strategy.
   * The order of executions is:
   *
   * 1. Apply all relations.
   * 2. Apply custom queries.
   * 3. Add search params.
   * 4. Apply orders clausules.
   * 5. Exec the query with limit and offset.
   */
  async paginateWithLimitAndOffset<T extends ObjectLiteral>({
    repository,
    page = 1,
    limit = 10,
    searchParams,
    relations = [],
    sortMap = { id: 'ASC' },
    customQueryCallback,
  }: ILimitOffsetPaginateParams<T>): Promise<ILimitOffsetPaginationResult<T>> {
    const skip = (page - 1) * limit;

    const query = repository.createQueryBuilder('entity');

    // apply relations from array
    if (relations && relations.length > 0) {
      relations.forEach((relation) => {
        if (!relation.includes('.')) {
          query.leftJoinAndSelect(
            `entity.${relation}`,
            relation.replace(/\./g, '_'),
          );
        } else {
          // TODO: check this
          query.leftJoinAndSelect(`${relation}`, relation.replace(/\./g, '_'));
        }
      });
    }
    // add custom queries
    if (customQueryCallback) {
      customQueryCallback(query);
    }

    // add search params to query
    if (searchParams) {
      Object.keys(searchParams).forEach((key) => {
        const value = searchParams[key] as string;
        if (customQueryCallback && value) {
          query.andWhere(`entity.${key} ILIKE :${key}`, {
            [key]: `%${value}%`,
          });
        }
        if (!customQueryCallback && value) {
          query.where(`entity.${key} ILIKE :${key}`, { [key]: `%${value}%` });
        }
      });
    }
    // add order
    if (sortMap) {
      Object.keys(sortMap).forEach((key, index) => {
        const value = sortMap[key];
        if (value && index === 0) {
          query.orderBy(`entity.${key}`, value);
        }
        // TODO: check this (issue bug: https://github.com/typeorm/typeorm/issues/6294)
        if (value && index > 0) {
          query.addOrderBy(`entity.${key}`, value);
        }
      });
    }
    // const sql = await query.getQuery();
    // console.log(sql);

    const [data, total] = await query
      // .orderBy(`entity.${sort}`, order)
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { items: data, page, limit, totalCount: total };
  }

  /** A service that find and paginate with cursor strategy.
   * The order of executions is:
   *
   * 1. Apply all relations.
   * 2. Add search params.
   * 3. Apply the cursor value. (if exists)
   * 4. Apply custom queries.
   * 5. Apply orders clausules.
   * 6. Exec the query.
   */
  async paginateWithCursor<T extends ObjectLiteral>({
    repository,
    cursor,
    defaultOrder,
    limit = 10,
    searchParams,
    sortMap,
    relations = [],
    customQueryCallback,
  }: ICursorParams<T>): Promise<ICursorPaginationResult<T>> {
    const query = repository.createQueryBuilder('entity');

    // apply relations from array
    if (relations && relations.length > 0) {
      relations.forEach((relation) => {
        if (!relation.includes('.')) {
          query.leftJoinAndSelect(
            `entity.${relation}`,
            relation.replace(/\./g, '_'),
          );
        } else {
          // TODO: check this
          query.leftJoinAndSelect(`${relation}`, relation.replace(/\./g, '_'));
        }
      });
    }
    // little trick for wheres
    query.where('1 = 1');

    // add search params to query
    if (searchParams) {
      Object.keys(searchParams).forEach((key) => {
        const value = searchParams[key] as string;
        if (value) {
          query.orWhere(`entity.${key} ILIKE :${key}`, { [key]: `%${value}%` });
        }
      });
    }

    // apply the cursor value
    if (cursor) {
      query.andWhere(
        `entity.${defaultOrder.field} ${
          defaultOrder.order === 'ASC' ? '>' : '<'
        } :cursor`,
        { cursor },
      );
    }

    // add custom queries
    if (customQueryCallback) {
      customQueryCallback(query);
    }

    // order the query by default
    query.orderBy(`entity.${defaultOrder.field}`, defaultOrder.order);

    // add order
    if (sortMap) {
      Object.keys(sortMap).forEach((key) => {
        const value = sortMap[key];
        if (value) {
          query.addOrderBy(key, value);
        }
      });
    }
    // determine if exists another page
    const [data] = await query.getManyAndCount();
    const resizeItems = data.slice(0, limit + 1);
    const hasNextPage = resizeItems.length > limit;
    const resultData = hasNextPage ? resizeItems.slice(0, -1) : data;

    const nextCursor = hasNextPage
      ? (resultData[resultData.length - 1][defaultOrder.field] as
          | number
          | string
          | null)
      : null;

    return {
      items: resultData,
      hasNextPage,
      nextCursor: nextCursor ?? '',
      limit,
    };
  }
}
