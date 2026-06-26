export interface Team {
  id: number;
  name: string;
  base: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTeamInput {
  name: string;
  base: string;
}

export interface UpdateTeamInput {
  name?: string;
  base?: string;
}
