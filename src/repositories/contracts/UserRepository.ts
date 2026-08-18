import type { UserSummary } from '../../models/user';

export interface UserRepository {
  getSummariesByIds: (ids: string[]) => Promise<UserSummary[]>;
  searchByTerm: (term: string) => Promise<UserSummary[]>;
}
