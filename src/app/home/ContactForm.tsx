"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>();

    const onSubmit = async (data: FormValues) => {
        setIsSubmitting(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setFormStatus("success");
            reset();
            setTimeout(() => setFormStatus("idle"), 5000);
        } catch (error) {
            setFormStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div>
                    <label htmlFor="name" className="block text-xs sm:text-sm text-gray-400 mb-1">Your Name</label>
                    <Input
                        id="name"
                        className={`bg-gray-800/50 border h-9 sm:h-10 text-sm ${errors.name ? "border-red-500" : "border-gray-700"} focus:border-blue-500 text-white`}
                        {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && <p className="text-red-500 text-[10px] sm:text-xs mt-0.5 sm:mt-1">{errors.name.message}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="block text-xs sm:text-sm text-gray-400 mb-1">Your Email</label>
                    <Input
                        id="email"
                        className={`bg-gray-800/50 border h-9 sm:h-10 text-sm ${errors.email ? "border-red-500" : "border-gray-700"} focus:border-blue-500 text-white`}
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address"
                            }
                        })}
                    />
                    {errors.email && <p className="text-red-500 text-[10px] sm:text-xs mt-0.5 sm:mt-1">{errors.email.message}</p>}
                </div>
            </div>

            <div>
                <label htmlFor="subject" className="block text-xs sm:text-sm text-gray-400 mb-1">Subject</label>
                <Input
                    id="subject"
                    className={`bg-gray-800/50 border h-9 sm:h-10 text-sm ${errors.subject ? "border-red-500" : "border-gray-700"} focus:border-blue-500 text-white`}
                    {...register("subject", { required: "Subject is required" })}
                />
                {errors.subject && <p className="text-red-500 text-[10px] sm:text-xs mt-0.5 sm:mt-1">{errors.subject.message}</p>}
            </div>

            <div>
                <label htmlFor="message" className="block text-xs sm:text-sm text-gray-400 mb-1">Message</label>
                <Textarea
                    id="message"
                    className={`bg-gray-800/50 border text-sm ${errors.message ? "border-red-500" : "border-gray-700"} focus:border-blue-500 text-white min-h-[80px] sm:min-h-[120px]`}
                    {...register("message", { required: "Message is required" })}
                />
                {errors.message && <p className="text-red-500 text-[10px] sm:text-xs mt-0.5 sm:mt-1">{errors.message.message}</p>}
            </div>

            <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-white border-0 h-9 sm:h-11 relative overflow-hidden group text-xs sm:text-sm"
            >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center justify-center gap-1 sm:gap-2">
                    {formStatus === "idle" && (
                        <>
                            <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                            Send Message
                        </>
                    )}
                    {isSubmitting && "Sending..."}
                    {formStatus === "success" && "Message Sent!"}
                    {formStatus === "error" && "Error! Try Again"}
                </span>
            </Button>

            {formStatus === "success" && (
                <div
                    role="status"
                    className="animate-rise-in text-green-500 text-xs sm:text-sm flex items-center gap-1"
                >
                    <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                    Thanks for reaching out! I'll get back to you soon.
                </div>
            )}

            {formStatus === "error" && (
                <div
                    role="status"
                    className="animate-rise-in text-red-500 text-xs sm:text-sm flex items-center gap-1"
                >
                    Something went wrong. Please try again later.
                </div>
            )}
        </form>
    );
}
