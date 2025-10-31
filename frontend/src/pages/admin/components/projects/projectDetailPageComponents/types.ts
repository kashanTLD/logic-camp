export interface ProjectDetailPayload {
  success?: boolean;
  data?: {
    project: any;
    tasks: any[];
    progress: number;
  };
}

export interface RecurringsListResponse {
  success?: boolean;
  data?: { recurrings: any[]; pagination?: any };
}

export interface UpsellResponse {
  success?: boolean;
  data?: {
    upsells: any[];
  };
}
