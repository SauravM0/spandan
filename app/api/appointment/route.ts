import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'

// Validation schema for appointment form
const appointmentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  appointmentType: z.enum(['consultation', 'lab-test', 'health-checkup', 'follow-up']),
  message: z.string().optional(),
  doctorPreference: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validationResult = appointmentSchema.safeParse(body)
    
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.errors },
        { status: 400 }
      )
    }

    const {
      name,
      email,
      phone,
      preferredDate,
      preferredTime,
      appointmentType,
      message,
      doctorPreference
    } = validationResult.data

    // Create transporter for sending emails
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // Use TLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Email content for clinic
    const clinicEmailContent = `
      <h2>New Appointment Request</h2>
      <p><strong>Patient Details:</strong></p>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Phone:</strong> ${phone}</li>
        <li><strong>Preferred Date:</strong> ${preferredDate}</li>
        <li><strong>Preferred Time:</strong> ${preferredTime}</li>
        <li><strong>Appointment Type:</strong> ${appointmentType}</li>
        ${doctorPreference ? `<li><strong>Doctor Preference:</strong> ${doctorPreference}</li>` : ''}
        ${message ? `<li><strong>Additional Message:</strong> ${message}</li>` : ''}
      </ul>
      <p>Please contact the patient to confirm the appointment.</p>
    `

    // Email content for patient
    const patientEmailContent = `
      <h2>Appointment Request Received</h2>
      <p>Dear ${name},</p>
      <p>Thank you for your appointment request at Spandan Super Speciality Clinic. We have received your request with the following details:</p>
      <ul>
        <li><strong>Preferred Date:</strong> ${preferredDate}</li>
        <li><strong>Preferred Time:</strong> ${preferredTime}</li>
        <li><strong>Appointment Type:</strong> ${appointmentType}</li>
        ${doctorPreference ? `<li><strong>Doctor Preference:</strong> ${doctorPreference}</li>` : ''}
      </ul>
      <p>Our team will contact you shortly at ${phone} to confirm your appointment.</p>
      <hr>
      <p><strong>Spandan Super Speciality Clinic</strong><br>
      Phone: +91-9876543210<br>
      Email: info@spandanclinic.com<br>
      Address: 123 Main Street, Pune, Maharashtra 411001</p>
      <p>Hours: Monday-Saturday: 8:00 AM - 7:00 PM</p>
    `

    // Send email to clinic
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: 'appointments@spandanclinic.com', // Replace with actual clinic email
      subject: `New Appointment Request - ${name}`,
      html: clinicEmailContent,
    })

    // Send confirmation email to patient
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Appointment Request Confirmation - Spandan Super Speciality Clinic',
      html: patientEmailContent,
    })

    return NextResponse.json(
      {
        message: 'Appointment request submitted successfully',
        success: true,
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Appointment API Error:', error)
    return NextResponse.json(
      {
        error: 'Failed to process appointment request',
        message: 'Please try again or contact us directly',
      },
      { status: 500 }
    )
  }
}
