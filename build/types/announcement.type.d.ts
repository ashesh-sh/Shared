export interface IAnnouncement {
    title: string;
    message: string;
    isMaintenance?: boolean;
    isDeleted?: boolean;
    createdBy?: string;
    updatedBy?: string;
}
