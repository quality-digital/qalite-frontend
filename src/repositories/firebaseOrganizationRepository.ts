import type { OrganizationRepository } from './contracts/OrganizationRepository';
import {
  addUserToOrganization,
  approveOrganizationAccessRequest,
  cancelOrganizationAccessRequest,
  createOrganization,
  deleteOrganization,
  getOrganizationDetail,
  getUserOrganization,
  listOrganizationsSummary,
  requestOrganizationAccess,
  removeUserFromOrganization,
  updateOrganization,
  uploadOrganizationLogo,
} from './firebase/organizations';

export const firebaseOrganizationRepository: OrganizationRepository = {
  list: listOrganizationsSummary,
  getById: getOrganizationDetail,
  listSummary: listOrganizationsSummary,
  getDetail: getOrganizationDetail,
  create: createOrganization,
  update: updateOrganization,
  uploadLogo: uploadOrganizationLogo,
  delete: deleteOrganization,
  addUser: addUserToOrganization,
  removeUser: removeUserFromOrganization,
  requestAccess: requestOrganizationAccess,
  cancelAccessRequest: cancelOrganizationAccessRequest,
  approveAccessRequest: approveOrganizationAccessRequest,
  getUserOrganizationByUserId: getUserOrganization,
};
