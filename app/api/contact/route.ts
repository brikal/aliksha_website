import { NextResponse } from 'next/server'

// NOTE: API routes only work in server mode (not with output: 'export')
// For static export, forms should use client-side alternatives like Web3Forms

export async function POST(request: Request) {
    try {
        const body = await request.json()

        const { name, phone, email, message } = body

        // Basic validation
        if (!name || name.length < 2) {
            return NextResponse.json({ success: false, error: 'Name is required (min 2 characters)' }, { status: 400 })
        }
        if (!phone || phone.length < 10) {
            return NextResponse.json({ success: false, error: 'Valid phone number is required' }, { status: 400 })
        }
        if (!message || message.length < 10) {
            return NextResponse.json({ success: false, error: 'Message is required (min 10 characters)' }, { status: 400 })
        }

        // TODO: Send email via Resend when API key is configured
        // const resend = new Resend(process.env.RESEND_API_KEY)
        // await resend.emails.send({
        //   from: 'Aliksha Website <noreply@aliksha.in>',
        //   to: process.env.ADMIN_EMAIL!,
        //   subject: 'New Contact Form Submission — Aliksha Website',
        //   html: `
        //     <h2>New Contact Form Submission</h2>
        //     <p><strong>Name:</strong> ${name}</p>
        //     <p><strong>Phone:</strong> ${phone}</p>
        //     <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        //     <p><strong>Message:</strong> ${message}</p>
        //   `,
        // })

        console.log('Contact form submission:', { name, phone, email, message })

        return NextResponse.json({
            success: true,
            message: 'Thank you! We\'ll contact you within 24 hours.',
        })
    } catch (error) {
        console.error('Contact form error:', error)
        return NextResponse.json(
            { success: false, error: 'Something went wrong. Please try again.' },
            { status: 500 }
        )
    }
}
