export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
}

export interface UserLookupResponse {
  users: UserProfile[];
}
