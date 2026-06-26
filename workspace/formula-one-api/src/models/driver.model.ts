export interface Driver {
  id: number;
  name: string;
  carNumber: number;
  teamId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDriverInput {
  name: string;
  carNumber: number;
  teamId: number;
}

export interface UpdateDriverInput {
  name?: string;
  carNumber?: number;
  teamId?: number;
}
