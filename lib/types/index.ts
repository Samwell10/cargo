
export interface ISmartContract {
    id: string;
    parties: string;
    status: string;
    milestone: string;
    document: string;
    releaseSchedule: Date;
}

export interface IPayment {
    id: string;
    client: string;
    statusTracking: string;
    milestone: string;
    documentStatus: string;
    releaseTrigger: string;

}


