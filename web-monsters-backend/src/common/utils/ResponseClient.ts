// import { HttpException, HttpStatus } from '@nestjs/common';
// import { UNIQUE_BRANCH_SLUG_PER_ORG } from 'src/organizations/entities/Branch.entity';
// import { UNIQUE_EQUIPMENT_CODE_PER_ORG } from 'src/organizations/entities/Equipment.entity';
// import { UNIQUE_INVITATION_CLERK_ID } from 'src/organizations/entities/OrganizationInvitation.entity';
// import { UNIQUE_SPECIALTY_NAME_PER_ORG } from 'src/organizations/entities/Specialty.entity';

// export enum PostgresErrorCode {
//   UniqueViolation = '23505',
//   CheckViolation = '23514',
//   NotNullViolation = '23502',
//   ForeignKeyViolation = '23503',
// }

// export type PostgresError = {
//   code: PostgresErrorCode;
//   constraint: string;
//   message: string;
//   detail?: string;
//   name: string;
//   stack?: string;
// };

// export interface IResponseClient {
//   data: any;
//   message: string;
//   statusCode: number;
// }

// export class ResponseClient {
//   static success<T>(data: T, statusCode: HttpStatus = HttpStatus.OK) {
//     return { statusCode, data, message: 'OK' };
//   }

//   static failed(message: string, status: HttpStatus): HttpException {
//     throw new HttpException(message, status);
//   }

//   static customFailed(error: PostgresError, status: HttpStatus): HttpException {
//     console.error(
//       'Error |',
//       error.code,
//       '|',
//       error.constraint,
//       '|',
//       error.detail,
//       '|',
//       error.message,
//     );
//     const pgError = error.code; // error code from Postgres
//     let message = 'Ha ocurrido un error inesperado.';
//     let statusCode = status;

//     switch (pgError) {
//       case PostgresErrorCode.UniqueViolation:
//         message =
//           ConstraintError[error.constraint as keyof typeof ConstraintError];
//         statusCode = HttpStatus.CONFLICT;
//         break;

//       case PostgresErrorCode.NotNullViolation:
//         message = `El campo es obligatorio y no puede estar vacío.`;
//         statusCode = HttpStatus.BAD_REQUEST;
//         break;

//       case PostgresErrorCode.ForeignKeyViolation:
//         if (error.detail && error.detail.includes('is not present')) {
//           message = 'El registro relacionado que intentas vincular no existe.';
//         } else {
//           // TODO: REMOVE THIS MESSAGE
//           message = 'No se puede eliminar porque tiene registros asociados';
//         }
//         statusCode = HttpStatus.BAD_REQUEST;
//         break;

//       case PostgresErrorCode.CheckViolation:
//         message =
//           'Los datos proporcionados no cumplen con las reglas de validación requeridas.';
//         statusCode = HttpStatus.BAD_REQUEST;
//         break;

//       default:
//         message = 'Ha ocurrido un error inesperado.';
//         break;
//     }

//     throw new HttpException(message, statusCode);
//   }
// }

// const ConstraintError = {
//   // user
//   ['UNIQUE_ACCOUNT_EMAIL']: 'The email is already in use',

//   // organization
//   ['UNIQUE_ORG_SLUG']: 'The organization slug is already in use',
//   [UNIQUE_EQUIPMENT_CODE_PER_ORG]: 'The equipment code is already in use',
//   [UNIQUE_BRANCH_SLUG_PER_ORG]: 'The branch slug is already in use',

//   // invitation
//   [UNIQUE_INVITATION_CLERK_ID]: 'The invitation is already in use',

//   // specialty
//   [UNIQUE_SPECIALTY_NAME_PER_ORG]: 'The specialty name is already in use',
// } as const;
