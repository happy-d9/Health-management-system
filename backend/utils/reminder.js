const cron = require('node-cron');
const Appointment = require('../model/appoinment');
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

function startReminders() {
  // Run every day at 08:00 server local time
  cron.schedule('0 8 * * *', async () => {
    try {
      const tomorrowStart = new Date();
      tomorrowStart.setDate(tomorrowStart.getDate() + 1);
      tomorrowStart.setHours(0, 0, 0, 0);
      const tomorrowEnd = new Date(tomorrowStart);
      tomorrowEnd.setHours(23, 59, 59, 999);

      const apps = await Appointment.find({
        time: { $gte: tomorrowStart, $lte: tomorrowEnd },
        status: 'approved'
      }).populate('patient').populate({
        path: 'doctor',
        populate: { path: 'user' }
      });

      for (const a of apps) {
        const phone = a.patient?.phone;
        if (!phone) continue;
        const message = `Reminder: You have an appointment on ${a.time.toLocaleString()} with Dr. ${a.doctor.user.name} (${a.doctor.speciality}).`;
        try {
          await client.messages.create({ body: message, from: process.env.TWILIO_PHONE, to: phone });
          console.log('Sent reminder to', phone);
        } catch (twErr) {
          console.error('Twilio send error', twErr.message);
        }
      }
    } catch (err) {
      console.error('Reminder cron error', err);
    }
  });
}

module.exports = { startReminders };
