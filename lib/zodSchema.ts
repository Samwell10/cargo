import { Input } from "@/components/ui/input";
import { ComponentIcon } from "lucide-react";
import { number, string, z } from "zod";

export const signUpSchema = z.object({
    first_name: z
        .string({ required_error: "First name is required" })
        .min(1, "First name is required"),
    last_name: z
        .string({ required_error: "Last name is required" })
        .min(1, "Last name is required"),
    address: z.string().optional(), // Initially optional
    name: z.string().optional(), // Initially optional
    email: z
        .string({ required_error: "Email is required" })
        .email("Invalid email address"),
    phone_number: z
        .string()
        .regex(/^\+?[0-9\s-]+$/, "Invalid phone number format")
        .min(10, "Phone number must be at least 10 digits"),
    role: z
        .enum(["CLIENT", "AGENT"], { required_error: "User role is required" }),
    password: z
        .string({ required_error: "Password is required" })
        .min(6, "Password must be at least 6 characters long"),
}).refine(
    (data) => data.role === "AGENT" || !!data.address?.trim(),
    {
        message: "Address is required for clients",
        path: ["address"], // Attach error to "address" field
    }
)
    .refine(
        (data) => data.role === "AGENT" || !!data.name?.trim(),
        {
            message: "Business name is required for clients",
            path: ["name"], // Attach error to "name" field
        }
    );



export const signInSchema = z.object({

    email: z
        .string({ required_error: "Email is required" })
        .email("Invalid email address"),

    password: z
        .string({ required_error: "Password is required" })
        .min(6, "Password must be at least 6 characters long"),
});
export const kycSchema = z
    .object({
        country: z
            .string({ required_error: "Country is required" })
            .min(1, "Country is required"),
        document_type: z.enum(["PASSPORT", "DRIVER_LICENSE", "NATIONAL_ID"], {
            required_error: "Document type is required",
        }),
        front_document: z
            .object({
                name: z.string(),
                type: z.string(),
                size: z.number().max(5 * 1024 * 1024), // 5MB max size
            })
            .nullable().optional()
            .refine(
                (file) =>
                    file === null || /\.(png|jpg|jpeg|pdf)$/i.test(file?.name ?? ""),
                {
                    message: "Invalid file type. Only .png, .jpg, .jpeg, and .pdf are allowed.",
                }
            ),
        back_document: z
            .object({
                name: z.string(),
                type: z.string(),
                size: z.number().max(5 * 1024 * 1024), // 5MB max size
            })
            .nullable().optional()
            .refine(
                (file) =>
                    file === null || /\.(png|jpg|jpeg|pdf)$/i.test(file?.name ?? ""),
                {
                    message: "Invalid file type. Only .png, .jpg, .jpeg, and .pdf are allowed.",
                }
            ),
        document: z
            .object({
                name: z.string(),
                type: z.string(),
                size: z.number().max(5 * 1024 * 1024), // 5MB max size
            })
            .nullable().optional()
            .refine(
                (file) =>
                    file === null || /\.(png|jpg|jpeg|pdf)$/i.test(file?.name ?? ""),
                {
                    message: "Invalid file type. Only .png, .jpg, .jpeg, and .pdf are allowed.",
                }
            ),
    })
    // Refining for document type PASSPORT - document is required
    .refine(
        (data) => data.document_type === "PASSPORT" ? !!data.document?.name : true,
        {
            message: "Document is required for Passport.",
            path: ["document"],
        }
    )
    // Refining for document types other than PASSPORT - front_document and back_document are required
    .refine(
        (data) =>
            data.document_type !== "PASSPORT"
                ? !!data.front_document?.name && !!data.back_document?.name
                : true,
        {
            message: "Front and back documents are required for Driver's License or National ID.",
            path: ["front_document", "back_document"],
        }
    );



export const userPaymentSchema = z.object({
    bankName: z
        .string({ required_error: "Bank is required" })
        .min(1, "Bank is required"),
    bankBranch: z
        .string({ required_error: "Bank branch is required" })
        .min(1, "Bank branch is required"),
    accountNumber: z
        .string({ required_error: "account number is required" })
        .min(1, "account number is required"),
});

export const cardSchema = z.object({
    name: z
        .string({ required_error: "card holder name is required" })
        .min(1, "card holder name is required"),
    cardNumber: z
        .string({ required_error: "card number is required" })
        .min(1, "card number is required"),
    cvv: z
        .string({ required_error: "cvv is required" })
        .min(1, "cvv is required").max(3, "cvv must be 3 digits"),
    expiryDate: z.date({
        required_error: "A date of birth is required.",
    }),

});

export const paymentSchema = z.object({
    name: z
        .string({ required_error: "Business name is required" })
        .min(1, "Business Name is required"),
    email: z
        .string({ required_error: "Email is required" })
        .email("Invalid email address"),
    address: z.string({ required_error: "Address is required" }).min(1, "Address is required"),
    amount: z.coerce
        .number()
        .min(0, "Amount must be greater than 0"),
    currency: z.string({ required_error: "Currency is required" }).min(1, "Currency is required"),
    purpose: z.string({ required_error: "Purpose of Payment is required" }).min(1, "Purpose of Payment is required"),
    document: z
        .object({
            name: z.string(),
            type: z.string(),
            size: z.number().max(5 * 1024 * 1024), // 5MB max size
        })
        .nullable()
        .refine(
            (file) => file === null || /\.(png|jpg|jpeg|pdf)$/i.test(file?.name),
            { message: "Invalid file type. Only .png, .jpg, .jpeg, and .pdf are allowed." }
        )
        .refine(
            (file) => file !== null, // Ensure at least one file is uploaded
            { message: "Please upload a file." }
        ),
});



export const ticketSchema = z
    .object({
        name: z.string().min(1, "Ticket name is required"),
        priority_level: z.enum(["LOW", "MEDIUM", "HIGH"], {
            required_error: "Priority level is required",
        }),
        ticket_type: z.enum(["GENERAL_SUPPORT", "PAYMENT_ISSUES", "SMART_CONTRACT", "DOCUMENT_VERIFICATION", "GROUPAGE"], {
            required_error: "Ticket type is required",
        }),
        description: z.string().min(1, "Description is required"),

        // Groupage-specific fields (initially optional)
        // size: z.string().optional(),
        // price: z.coerce.number().optional(),
        port_of_loading: z.string().optional(),
        port_of_destination: z.string().optional(),
        date_of_loading: z.date().optional(),
        date_of_arrival: z.date().optional(),
        // agents: z.array(z.string()).optional(),
        // agents: z.string().optional(),
        freight_type: z.enum(["AIR", "SEA", "ROAD"], {
            required_error: "freight type is required",
        }),
        carrier: z.string().optional(),
        width: z.string().optional(),
        breadth: z.string().optional(),
        height: z.string().optional(),
        weight: z.string().optional(),





        // Document validation
        documents: z
            .instanceof(File)
            .or(z.null()) // Explicitly allows null
            .refine(
                (file) => file === null || /\.(png|jpg|jpeg|pdf)$/i.test(file.name),
                { message: "Invalid file type. Only .png, .jpg, .jpeg, and .pdf are allowed." }
            )
            .refine(
                (file) => file === null || file.size <= 5 * 1024 * 1024,
                { message: "File size must be under 5MB" }
            ),

    })
    // Enforce required fields when `ticket_type === "GROUPAGE"`
    // .refine(
    //     (data) => data.ticket_type !== "GROUPAGE" || !!data.size?.trim(),
    //     { message: "Size is required for GROUPAGE tickets", path: ["size"] }
    // )
    // .refine(
    //     (data) => data.ticket_type !== "GROUPAGE" || data.price !== undefined,
    //     { message: "Price is required for GROUPAGE tickets", path: ["price"] }
    // )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.port_of_loading,
        { message: "Port of loading is required for GROUPAGE tickets", path: ["port_of_loading"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.port_of_destination,
        { message: "Port of destination is required for GROUPAGE tickets", path: ["port_of_destination"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.date_of_loading,
        { message: "Date of loading is required for GROUPAGE tickets", path: ["date_of_loading"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.date_of_arrival,
        { message: "Date of arrival is required for GROUPAGE tickets", path: ["date_of_arrival"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.carrier,
        { message: "Carrier is required for GROUPAGE tickets", path: ["carrier"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.weight,
        { message: "weight is required for GROUPAGE tickets", path: ["weight"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.width,
        { message: "width is required for GROUPAGE tickets", path: ["width"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.breadth,
        { message: "breadth is required for GROUPAGE tickets", path: ["breadth"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.height,
        { message: "height is required for GROUPAGE tickets", path: ["height"] }
    )
    .refine(
        (data) =>
            data.ticket_type !== "GROUPAGE" ||
            (data.width && data.breadth && data.height && (Number(data.width) * Number(data.breadth) * Number(data.height)) <= 32000),
        { message: "Total volume must be 32,000 or less for GROUPAGE tickets", path: ["width"] }
    )
    .refine(
        (data) => data.ticket_type !== "GROUPAGE" || !!data.freight_type,
        { message: "freight_type is required for GROUPAGE tickets", path: ["freight_type"] }
    )
    .refine(
        (data) => data.port_of_destination !== data.port_of_loading,
        {
            message: "Port of Destination cannot be the same as Port of Loading",
            path: ["port_of_destination"], // You can also target `port_of_loading` if needed
        }
    );

// .refine(
//     (data) => data.ticket_type !== "GROUPAGE" || !!data.agents,
//     { message: "Agent selection is required for GROUPAGE tickets", path: ["agents"] }
// );


export const cargoSchema = z.object({
    volume: z
        .string({ required_error: "volume is required" })
        .min(1, "volume is required"),
    route: z
        .string({ required_error: "route is required" })
        .min(1, "route is required"),
    service: z.string().optional(),
    cargo_status: z.string().optional(),
    weight: z
        .string({ required_error: "weight is required" })
        .min(1, "weight is required"),
    total: z.coerce
        .number()
        .min(0, "Amount must be greater than 0"),
    arrivalDate: z.date({
        required_error: "An estimated arrival date is required.",
    }),



});



