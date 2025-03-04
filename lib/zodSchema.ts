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


export const ticketSchema = z.object({
    ticketName: z.string().min(1, "Ticket name is required"),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"], {
        required_error: "Priority level is required",
    }),
    ticketType: z.string().min(1, "Ticket type is required"),
    size: z.string().min(1, "Size is required"),
    price: z.coerce.number().min(0, "Price must be greater than 0"),
    portLoading: z.string().min(1, "Port of loading is required"),
    portDestination: z.string().min(1, "Port of destination is required"),
    dateLoading: z.date({ required_error: "Date of loading is required" }),
    dateArrival: z.date({ required_error: "Date of arrival is required" }),
    agent: z.string().min(1, "Agent selection is required"),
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
        ),
});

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



