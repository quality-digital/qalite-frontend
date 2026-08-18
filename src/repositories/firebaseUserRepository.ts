import type { UserRepository } from './contracts/UserRepository';
import { getUserSummariesByIds, searchUsersByTerm } from './firebase/users';

export const firebaseUserRepository: UserRepository = {
  getSummariesByIds: getUserSummariesByIds,
  searchByTerm: searchUsersByTerm,
};
