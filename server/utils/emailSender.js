const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendInterviewInvite = async (
  to,
  subject,
  startTime,
  endTime,
  description,
) => {
  console.log(
    `Attempting to send email to ${to} from ${process.env.FROM_EMAIL}`,
  );
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Your Company//Interview Scheduler//EN
BEGIN:VEVENT
UID:${Date.now()}@interviewscheduler.com
DTSTART:${startTime.toISOString().replace(/[-:]/g, "").split(".")[0]}Z
DTEND:${endTime.toISOString().replace(/[-:]/g, "").split(".")[0]}Z
SUMMARY:${subject}
DESCRIPTION:${description}
END:VEVENT
END:VCALENDAR`;

  const msg = {
    to,
    from: process.env.FROM_EMAIL || "your-email@example.com", // Use env var or fallback
    subject,
    text: description,
    attachments: [
      {
        content: Buffer.from(icsContent).toString("base64"),
        filename: "invite.ics",
        type: "application/ics",
        disposition: "attachment",
      },
    ],
  };

  try {
    await sgMail.send(msg);
    console.log(`Email sent successfully to ${to}`);
  } catch (error) {
    console.error(`Error sending email to ${to}:`, error.message);
  }
};

module.exports = { sendInterviewInvite };
