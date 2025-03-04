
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
export interface ITicket {
    ticketID: string;
    subject: string;
    type: string;
    status: "New" | "In Progress" | "Completed";
    priority: "LOW" | "MEDIUM" | "HIGH";
    assignee: string[];
    creationTime: string;
    lastUpdate: string;
    company: string;
    preferredContactInfo: string;
    languagePreference: string;
    document: string;
    description: string;
    ticketActivity: {
        time: string;
        activity: string;
    }[];
    upcomingTasks: {
        task: string;
        dueDate: string;
    }[];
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
