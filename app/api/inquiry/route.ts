import { NextResponse } from 'next/server'

// NOTE: API routes only work in server mode (not with output: 'export')

export async function POST(request: Request) {
    try {
        const body = await request.json()

        const { name, phone, email, company, category, subCategory, productName, quantity, message } = body

        // Basic validation
        if (!name || name.length < 2) {
            return NextResponse.json({ success: false, error: 'Name is required' }, { status: 400 })
        }
        if (!phone || phone.length < 10) {
            return NextResponse.json({ success: false, error: 'Valid phone number is required' }, { status: 400 })
        }
        if (!category || !['sarees', 'dresses', 'others'].includes(category)) {
            return NextResponse.json({ success: false, error: 'Valid category is required' }, { status: 400 })
        }
        if (!subCategory) {
            return NextResponse.json({ success: false, error: 'Sub-category is required' }, { status: 400 })
        }

        // TODO: Send emails via Resend when API key is configured
        // const resend = new Resend(process.env.RESEND_API_KEY)
        //
        // // Admin notification
        // await resend.emails.send({
        //   from: 'Aliksha Website <noreply@aliksha.in>',
        //   to: process.env.ADMIN_EMAIL!,
        //   subject: 'New Product Inquiry — Aliksha Website',
        //   html: `<h2>New Inquiry</h2>
        //     <p><strong>Name:</strong> ${name}</p>
        //     <p><strong>Company:</strong> ${company || 'N/A'}</p>
        //     <p><strong>Phone:</strong> ${phone}</p>
        //     <p><strong>Email:</strong> ${email || 'N/A'}</p>
        //     <p><strong>Category:</strong> ${category}</p>
        //     <p><strong>Sub-Category:</strong> ${subCategory}</p>
        //     <p><strong>Product:</strong> ${productName || 'N/A'}</p>
        //     <p><strong>Quantity:</strong> ${quantity || 'N/A'}</p>
        //     <p><strong>Message:</strong> ${message || 'N/A'}</p>`,
        // })
        //
        // // Confirmation to customer (if email provided)
        // if (email) {
        //   await resend.emails.send({
        //     from: 'Aliksha Dresses & Kurtis <noreply@aliksha.in>',
        //     to: email,
        //     subject: 'We received your inquiry — Aliksha Dresses & Kurtis',
        //     html: `<h2>Thank you for your inquiry!</h2>
        //       <p>We have received your inquiry and will get back to you within 24 hours.</p>
        //       <p>You can also reach us on WhatsApp for a quicker response.</p>`,
        //   })
        // }

        console.log('Inquiry form submission:', body)

        return NextResponse.json({
            success: true,
            message: 'Inquiry submitted! We\'ll get back to you within 24 hours.',
        })
    } catch (error) {
        console.error('Inquiry form error:', error)
        return NextResponse.json(
            { success: false, error: 'Something went wrong. Please try again.' },
            { status: 500 }
        )
    }
}
