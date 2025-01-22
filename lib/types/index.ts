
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


export interface ChildFormRef {
    validateAndGetData: () => Promise<{
        isValid: boolean;
        values: any;
        errors: any;
    }>;
}


export interface Template {
    title: string;
    description: string;
}

export interface ContractTemplatesProps {
    templates: Template[]; 
}
