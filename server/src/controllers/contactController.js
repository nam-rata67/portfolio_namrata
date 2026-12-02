import {
  saveMessage,
  updateMessageStatus
} from '../services/storage.js';

import {
  emailConfigured,
  emailTransport
} from '../services/mailer.js';

export async function contact(req, res) {

  const {
    name,
    email,
    subject = 'Portfolio enquiry',
    message,
    website = ''
  } = req.body || {};

  // Spam protection
  if (website) {
    return res.json({
      ok: true,
      message: 'Thank you.'
    });
  }

  // Form validation
  if (
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    name.length > 80 ||
    typeof email !== 'string' ||
    email.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof subject !== 'string' ||
    subject.length > 100 ||
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.length > 3000
  ) {
    return res.status(400).json({
      error: 'Enter your name, valid email, and a message of at least 10 characters.'
    });
  }

  const item = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim() || 'Portfolio enquiry',
    message: message.trim(),
    emailStatus: emailConfigured()
      ? 'pending'
      : 'not_configured'
  };

  let id = null;
  let saved = false;
  let emailed = false;

  // STEP 1: Try to save the message
  // Storage failure will not stop email sending

  try {

    id = await saveMessage(item);
    saved = true;

  } catch (error) {

    console.error('Storage error:', error.message);

  }

  // STEP 2: Send email independently

  if (emailConfigured()) {

    try {

      await emailTransport().sendMail({

        from: process.env.SMTP_USER,

        to: process.env.CONTACT_TO ||
            process.env.SMTP_USER,

        replyTo: item.email,

        subject: '[Portfolio] ' +
          item.subject.replace(/[\r\n]/g, ' '),

        text: `
New Enquiry From Your Portfolio

Name: ${item.name}
Email: ${item.email}
Subject: ${item.subject}

Message:
${item.message}

Reply directly to contact the sender.
        `
      });

      emailed = true;

    } catch (error) {

      console.error(
        'SMTP sendMail error:',
        error.message
      );

    }

  }

  // STEP 3: Update stored message status

  if (saved && id) {

    try {

      await updateMessageStatus(
        id,
        emailed
          ? 'sent'
          : emailConfigured()
            ? 'failed'
            : 'not_configured'
      );

    } catch (error) {

      console.error(
        'Status update error:',
        error.message
      );

    }

  }

  // STEP 4: Return final response

  if (emailed) {

    return res.status(200).json({
      ok: true,
      saved,
      emailed: true,
      message: 'Message sent successfully. Thank you!'
    });

  }

  if (saved) {

    return res.status(200).json({
      ok: true,
      saved: true,
      emailed: false,
      notification: emailConfigured()
        ? 'failed'
        : 'not_configured',
      message: 'Message saved successfully. Thank you!'
    });

  }

  return res.status(502).json({
    ok: false,
    saved: false,
    emailed: false,
    error: 'Unable to send message. Please try again.'
  });

}