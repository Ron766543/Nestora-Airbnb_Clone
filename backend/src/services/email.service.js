const nodemailer = require("nodemailer");
const { google } = require("googleapis");
const config = require("../config/config");

const OAuth2 = google.auth.OAuth2;

const oauth2Client = new OAuth2(
  config.GOOGLE_CLIENT_ID,
  config.GOOGLE_CLIENT_SECRET,
  "https://developers.google.com/oauthplayground"
);

oauth2Client.setCredentials({
  refresh_token: config.GOOGLE_REFRESH_TOKEN,
});

async function createTransporter() {
  const accessToken = await oauth2Client.getAccessToken();

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: config.GOOGLE_USER,
      clientId: config.GOOGLE_CLIENT_ID,
      clientSecret: config.GOOGLE_CLIENT_SECRET,
      refreshToken: config.GOOGLE_REFRESH_TOKEN,
      accessToken: accessToken.token,
    },
  });
}

const sendEmail = async (to, subject, text, html) => {
  const transporter = await createTransporter();

  const info = await transporter.sendMail({
    from: `"Nestora" <${config.GOOGLE_USER}>`,
    to,
    subject,
    text,
    html,
  });

  return info;
};

module.exports = { sendEmail };
