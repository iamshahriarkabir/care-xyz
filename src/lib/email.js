import nodemailer from "nodemailer";

export const sendInvoiceEmail = async ({ to, userName, serviceName, cost, date, bookingId }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Care.xyz Support" <${process.env.GMAIL_USER}>`,
      to: to,
      subject: `Booking Confirmed: ${serviceName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #2563EB;">Booking Confirmation</h2>
          <p>Dear <strong>${userName}</strong>,</p>
          <p>Thank you for choosing Care.xyz. Your booking has been received successfully.</p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Service:</strong> ${serviceName}</p>
            <p><strong>Booking ID:</strong> ${bookingId}</p>
            <p><strong>Date:</strong> ${new Date(date).toDateString()}</p>
            <p><strong>Total Cost:</strong> ৳ ${cost}</p>
            <p><strong>Status:</strong> <span style="color: orange;">Pending Payment (COD)</span></p>
          </div>

          <p>Our team will contact you shortly to confirm the caregiver details.</p>
          <p>Best Regards,<br/>Care.xyz Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Email sending failed:", error);
  }
};