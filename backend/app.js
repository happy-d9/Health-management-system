require('dotenv').config();
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));


// Routes
app.use('/api/auth', require('./routes/auth'));
app.use("/api/doctor", require('./routes/doctors'));
app.use('/api/patients', require('./routes/patients'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/appointment', require('./routes/appointment'));
app.use('/api/slots', require('./routes/slot'));

// Start reminders
const { startReminders } = require('./utils/reminder');
startReminders();

// Catch 404
app.use((req, res, next) => {
  next(createError(404));
});

// Error handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

