# Authentication Flow

ADOS leverages Firebase Authentication for secure, frictionless access via Google Workspace SSO.

## 1. Authentication Flow Diagram

1. **Client Request**: User navigates to the ADOS web portal.
2. **SSO Login**: Next.js redirects to Firebase Auth (Google Provider).
3. **Token Issuance**: Google verifies the Arogyam Workspace identity and Firebase issues an ID Token (JWT).
4. **Client State**: Next.js stores the token and user profile in local state (Zustand) and sets an HttpOnly cookie for SSR support.
5. **API Authorization**: 
   - Next.js client attaches the Bearer Token to API Gateway requests.
   - **AWS API Gateway Custom Authorizer**: A lightweight Lambda function verifies the Firebase JWT signature.
   - If valid, the Authorizer injects the `userId` and `role` into the request context.
6. **Backend Execution**: Lambda receives the verified context and processes the domain logic.

## 2. Role-Based Access Control (RBAC)

We use Custom Claims in Firebase Auth to prevent unauthorized database modifications.
When an Admin changes a user's role in ADOS:
- The `identity-service` Lambda uses Firebase Admin SDK to set custom claims on the user (`{ admin: true, manager: false }`).
- The JWT minted on the next login intrinsically contains these permissions, preventing the need for a database lookup on every single API call.

## 3. Next.js Route Protection
- **Middleware**: Next.js Edge Middleware checks for the presence of the authentication cookie.
- Unauthenticated users are redirected to `/login`.
- Role-based routing (e.g., `/admin` routes) verifies the custom claims decoded from the token.
