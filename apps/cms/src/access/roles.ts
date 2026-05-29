import type { Access, FieldAccess } from 'payload'

export type UserRole = 'admin' | 'editor' | 'author'

type RoleUser = {
  role?: UserRole
}

const getRole = (user: unknown): UserRole | undefined =>
  typeof user === 'object' && user !== null && 'role' in user
    ? (user as RoleUser).role
    : undefined

export const hasRole = (user: unknown, roles: readonly UserRole[]): boolean => {
  const role = getRole(user)

  return Boolean(role && roles.includes(role))
}

export const admins: Access = ({ req }) => hasRole(req.user, ['admin'])

export const editorsAndAdmins: Access = ({ req }) =>
  hasRole(req.user, ['admin', 'editor'])

export const authenticated: Access = ({ req }) => Boolean(req.user)

export const publishedOnly: Access = () => ({
  status: {
    equals: 'published',
  },
})

export const ownOrEditor: Access = ({ req }) => {
  if (hasRole(req.user, ['admin', 'editor'])) {
    return true
  }

  if (!req.user) {
    return false
  }

  return {
    createdBy: {
      equals: req.user.id,
    },
  }
}

export const editorsCanPublish: FieldAccess = ({ req }) =>
  hasRole(req.user, ['admin', 'editor'])
