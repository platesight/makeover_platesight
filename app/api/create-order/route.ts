import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(request: Request) {
    try {
        const keyId = process.env.RAZORPAY_KEY_ID;
        const keySecret = process.env.RAZORPAY_KEY_SECRET;

        if (!keyId || !keySecret) {
            return NextResponse.json(
                { error: 'Razorpay credentials are not configured' },
                { status: 500 }
            );
        }

        const body = await request.json();
        const { amount, currency = 'INR', receipt = 'receipt_' + Math.random().toString(36).substring(7) } = body;

        if (!amount || amount < 100) {
            return NextResponse.json(
                { error: 'Amount must be at least 100 paise' },
                { status: 400 }
            );
        }

        const razorpay = new Razorpay({
            key_id: keyId,
            key_secret: keySecret,
        });

        const options = {
            amount: amount.toString(), // amount in smallest currency unit
            currency,
            receipt,
        };

        const order = await razorpay.orders.create(options);

        return NextResponse.json(
            { order_id: order.id, amount: order.amount, currency: order.currency, key_id: keyId },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Error creating Razorpay order:', error);
        const status = error.statusCode || 500;

        return NextResponse.json(
            { error: status === 401 ? 'Razorpay authentication failed' : 'Error creating order' },
            { status }
        );
    }
}
