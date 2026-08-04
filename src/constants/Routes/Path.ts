export const PATH = {
  HOME: '/',
  VARIABLES: '/variables',
  VARIABLE_DETAILS: '/variables/:variableId',
  ANY: '*',
} as const

export type AppPath = (typeof PATH)[keyof typeof PATH]

export const buildPath = {
  variableDetails: (variableId: string | number) =>
    PATH.VARIABLE_DETAILS.replace(':variableId', String(variableId)),
} as const
