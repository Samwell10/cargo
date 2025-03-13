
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
    ticket_uid: string;
    name: string;  // Updated from `subject`
    ticket_type: "GENERAL_SUPPORT" | "PAYMENT_ISSUES" | "SMART_CONTRACT" | "DOCUMENT_VERIFICATION" | "GROUPAGE";
    status: "New" | "In Progress" | "Completed";
    priority_level: "LOW" | "MEDIUM" | "HIGH"; // Updated from `priority`
    assignee: string[];
    created_at: string;
    lastUpdate: string;
    company: string;
    preferredContactInfo: string;
    languagePreference: string;
    documents: File | undefined; // Updated from `document`
    description: string;
    size: string;
    price: number;
    port_of_loading: string;
    port_of_destination: string;
    date_of_loading: Date;
    date_of_arrival: Date;
    width: string;
    weight: string;
    height: string;
    breadth: string;
    carrier: string;
    freight_type: "AIR" | "SEA" | "ROAD";
    agents: string;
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
    pdfUrl: string;
}

export interface ContractTemplatesProps {
    templates: Template[];
}
