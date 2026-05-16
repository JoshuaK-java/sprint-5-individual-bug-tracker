export type IssueStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "WONT_FIX";

export interface Issue {
  id: number;
  title: string;
  body: string;
  contact: string;
  status: IssueStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IssueListResponse {
  issues: Issue[];
  pagination: Pagination;
}

export interface IssueSingleResponse {
  issue: Issue;
}

export const ROLE_HIERARCHY = [
  "User",
  "Moderator",
  "Admin",
  "SuperAdmin",
  "Owner",
] as const;

export type Role = (typeof ROLE_HIERARCHY)[number];

export function hasRoleAtLeast(
  role: string | undefined,
  minRole: Role,
): boolean {
  if (!role) return false;
  return (
    ROLE_HIERARCHY.indexOf(role as Role) >= ROLE_HIERARCHY.indexOf(minRole)
  );
}
