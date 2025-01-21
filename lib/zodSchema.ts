import { z } from "zod";

export const signUpSchema = z.object({
    name: z
        .string({ required_error: "Business name is required" })
        .min(1, "Business Name is required"),
    email: z
        .string({ required_error: "Email is required" })
        .email("Invalid email address"),
    userType: z
        .enum(["business", "agent"], { required_error: "User type is required" }),
    password: z
        .string({ required_error: "Password is required" })
        .min(6, "Password must be at least 6 characters long"),
});

export const kycSchema = z.object({
    country: z
        .string({ required_error: "Country is required" })
        .min(1, "Country is required"),
    documentType: z
        .string({ required_error: "Document type is required" })
        .min(1, "Document Type is required"),
    document: z
        .array(
            z
                .object({
                    name: z.string(),
                    type: z.string(),
                    size: z.number().max(5 * 1024 * 1024), // Example: 5MB max size
                })
                .nullable()
        )
        .min(1, "Please upload at least one file.")
        .refine(
            (files) => files.every((file) => file === null || /\.(png|jpg|jpeg|pdf)$/i.test(file?.name)),
            { message: "Invalid file type. Only .png, .jpg, .jpeg, and .pdf are allowed." }
        ),
});

export const paymentSchema = z.object({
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