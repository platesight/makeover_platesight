"use client";

import React, { useRef, useState } from "react";
import { Button } from "./button";

interface RazorpayButtonProps {
    amount: number; // Amount in rupees
    className?: string;
    children?: React.ReactNode;
}

export function RazorpayButton({ amount, className, children }: RazorpayButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const paymentInProgressRef = useRef(false);

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if ((window as any).Razorpay) {
                resolve(true);
                return;
            }
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        if (paymentInProgressRef.current) {
            return;
        }

        const resetPaymentState = () => {
            paymentInProgressRef.current = false;
            setIsLoading(false);
        };

        try {
            paymentInProgressRef.current = true;
            setIsLoading(true);
            const res = await loadRazorpayScript();

            if (!res) {
                alert("Razorpay SDK failed to load. Are you online?");
                resetPaymentState();
                return;
            }

            // 1. Create Order
            const amountInPaise = amount * 100;
            const orderResponse = await fetch("/api/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: amountInPaise, currency: "INR" }),
            });

            if (!orderResponse.ok) {
                const errorData = await orderResponse.json();
                throw new Error(errorData.error || "Failed to create order");
            }

            const order = await orderResponse.json();
            const isTestMode = typeof order.key_id === "string" && order.key_id.startsWith("rzp_test_");

            // 2. Initialize Razorpay Checkout
            const options: any = {
                key: order.key_id,
                amount: order.amount,
                currency: order.currency,
                name: "PlateSight",
                description: "Monthly Subscription",
                order_id: order.order_id,
                prefill: {
                    name: "PlateSight Test Customer",
                    email: "test.customer@example.com",
                    contact: "+919999999999",
                    method: isTestMode ? "card" : undefined,
                },
                handler: async function (response: any) {
                    try {
                        // 3. Verify Payment
                        const verifyResponse = await fetch("/api/verify-payment", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            }),
                        });

                        const verifyData = await verifyResponse.json();

                        if (verifyResponse.ok) {
                            alert("Payment successful! Welcome to PlateSight.");
                        } else {
                            alert(`Payment verification failed: ${verifyData.error}`);
                        }
                    } catch (error) {
                        console.error("Verification error:", error);
                        alert("Payment verification failed due to network error.");
                    } finally {
                        resetPaymentState();
                    }
                },
                modal: {
                    ondismiss: resetPaymentState,
                },
                theme: {
                    color: "#DAA520", // Gold color from theme
                },
            };

            if (isTestMode) {
                options.retry = { enabled: false };
                options.config = {
                    display: {
                        blocks: {
                            cards: {
                                name: "Pay by Test Card",
                                instruments: [{ method: "card" }],
                            },
                        },
                        sequence: ["block.cards"],
                        preferences: {
                            show_default_blocks: false,
                        },
                    },
                };
            }

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.on("payment.failed", function (response: any) {
                alert(`Payment failed: ${response.error.description}`);
                resetPaymentState();
            });
            
            paymentObject.open();
        } catch (error: any) {
            console.error("Payment error:", error);
            alert(`Error initializing payment: ${error.message}`);
            resetPaymentState();
        }
    };

    return (
        <Button
            onClick={handlePayment}
            disabled={isLoading}
            className={className}
        >
            {isLoading ? "Processing..." : children || "Pay Now"}
        </Button>
    );
}
