import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

SENDGRID_API_KEY = os.getenv("SENDGRID_API_KEY")
FROM_EMAIL = os.getenv("FROM_EMAIL")


def send_email(to_email, subject, body):
    message = Mail(
        from_email=FROM_EMAIL,
        to_emails=to_email,
        subject=subject,
        plain_text_content=body
    )

    sg = SendGridAPIClient(SENDGRID_API_KEY)
    sg.send(message)


def notify_admin(name, email, message, ip):
    subject = "🚀 New Portfolio Contact Message"

    body = f"""
You received a new message from your portfolio website.

Name: {name}
Email: {email}
IP Address: {ip}

Message:
--------------------
{message}
--------------------
"""

    send_email(FROM_EMAIL, subject, body)


def auto_reply_user(name, user_email, message):
    subject = "✅ Message received – Thank you for contacting me"

    body = f"""
Hi {name},

Thank you for reaching out through my portfolio website.
I’ve successfully received your message.

Here’s a copy of what you sent:
--------------------
{message}
--------------------

I’ll review it and get back to you as soon as possible.

Best regards,
Aayushy
"""

    send_email(user_email, subject, body)