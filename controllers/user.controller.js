const UserModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.APP_MAIL,
    pass: process.env.MAIL_PASS,
  },
});

const registerUser = async (req, res) => {
  const { firstname, lastname, email, password,photo } = req.body;
  try {
    const saltround = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, saltround);

    const image=await cloudinary.uploader.upload(photo,{
      resource_type:"image",
    } )
    const user = await UserModel.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      photo: {
        public_id: image.public_id,
        secure_url: image.secure_url
      }
    });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });
    const fullname = `${firstname} ${lastname}`;
    const mailOptions = {
      from: `"Brand Identity App" <${process.env.APP_MAIL}>`,
      bcc: [
        "olarinde.uk@gmail.com",
        "bolumattew44@gmail.com",
        "aminahodun22@gmail.com",
        "faruqy124@gmail.com",
        "sikiruhmd@gmail.com",
        "petertoyins19@gmail.com",
        "kh9185197@gmail.com",
        "onifadjosh@gmail.com"
      ],
      subject: `Welcome to Brand Identity, ${firstname}. Let's build something iconic.`,
      html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Brand Identity</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #F4F4F4; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        
        <!-- PREHEADER -->
        <div style="display: none; max-height: 0px; overflow: hidden;">
          Your account is officially active. Step inside to start crafting your brand's new visual identity.
        </div>

        <!-- MAIN WRAPPER -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F4F4F4; padding: 40px 20px;">
          <tr>
            <td align="center">
              
              <!-- EMAIL CONTAINER -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #EAEAEA; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                
                <!-- HEADER / LOGO -->
                <tr>
                  <td align="center" style="padding: 30px 20px; border-bottom: 1px solid #EAEAEA; background-color: #111111;">
                    <h1 style="margin: 0; font-size: 20px; font-weight: 900; color: #FFFFFF; letter-spacing: 4px; text-transform: uppercase;">
                      Brand<span style="font-weight: 300;">Identity</span>
                    </h1>
                  </td>
                </tr>

                <!-- HERO IMAGE (Minion via CID) -->
                <tr>
                  <td align="center" style="padding: 40px 0 0 0; background-color: #FAFAFA;">
                    <img src="cid:minion-hero" alt="Minion Character" width="280" style="display: block; width: 100%; max-width: 280px; height: auto;">
                  </td>
                </tr>

                <!-- MAIN CONTENT -->
                <tr>
                  <td style="padding: 30px 40px 20px 40px;">
                    <h2 style="margin: 0 0 20px 0; font-size: 22px; font-weight: 700; color: #111111; letter-spacing: -0.5px; text-align: center;">
                      Welcome aboard, ${firstname}.
                    </h2>
                    <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 1.6; color: #555555; text-align: center;">
                      Your account is officially active. You now have full access to our suite of tools designed to elevate your brand's presence.
                    </p>
                    <p style="margin: 0 0 30px 0; font-size: 16px; line-height: 1.6; color: #555555; text-align: center;">
                      We've built this application to help you craft that experience perfectly, from visual assets to your brand's unique voice.
                    </p>

                    <!-- BULLETPROOF CTA BUTTON -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td align="center" style="padding: 10px 0 30px 0;">
                          <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td align="center" style="background-color: #111111; border-radius: 4px;">
                                <a href="https://your-app-link.com" target="_blank" style="display: inline-block; padding: 16px 40px; font-size: 16px; font-weight: 700; color: #FFFFFF; text-decoration: none; border-radius: 4px; letter-spacing: 0.5px;">
                                  Enter the Dashboard &rarr;
                                </a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- DIVIDER -->
                    <hr style="border: none; border-top: 1px solid #EAEAEA; margin: 0 0 30px 0;">

                    <!-- WHAT TO DISCOVER SECTION -->
                    <h3 style="margin: 0 0 15px 0; font-size: 14px; font-weight: 700; color: #111111; text-transform: uppercase; letter-spacing: 1px;">
                      A lot to discover inside:
                    </h3>
                    
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 10px;">
                      <tr>
                        <td width="30" valign="top" style="font-size: 16px; color: #111111;">&#10003;</td>
                        <td style="font-size: 15px; line-height: 1.5; color: #555555; padding-bottom: 12px;">
                          <strong style="color:#111111;">Build Visual Assets:</strong> Generate logo variations, color palettes, and typography scales in seconds.
                        </td>
                      </tr>
                      <tr>
                        <td width="30" valign="top" style="font-size: 16px; color: #111111;">&#10003;</td>
                        <td style="font-size: 15px; line-height: 1.5; color: #555555; padding-bottom: 12px;">
                          <strong style="color:#111111;">Define Your Voice:</strong> Use our AI tools to establish your brand's tone and messaging.
                        </td>
                      </tr>
                      <tr>
                        <td width="30" valign="top" style="font-size: 16px; color: #111111;">&#10003;</td>
                        <td style="font-size: 15px; line-height: 1.5; color: #555555; padding-bottom: 12px;">
                          <strong style="color:#111111;">Centralize Everything:</strong> Keep all your brand guidelines in one secure, shareable workspace.
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- FOOTER -->
                <tr>
                  <td align="center" style="padding: 30px; background-color: #FAFAFA; border-top: 1px solid #EAEAEA;">
                    <p style="margin: 0 0 10px 0; font-size: 13px; color: #888888;">
                      Need help? Just reply to this email. We're here for you.
                    </p>
                    <p style="margin: 0 0 15px 0; font-size: 13px; color: #888888;">
                      &copy; 2026 Brand Identity App. All rights reserved.
                    </p>
                    <p style="margin: 0; font-size: 11px; color: #BBBBBB;">
                      <a href="#" style="color: #888888; text-decoration: underline;">Unsubscribe</a> &nbsp;|&nbsp; 
                      <a href="#" style="color: #888888; text-decoration: underline;">Privacy Policy</a>
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
      `,
      // 👇 ATTACHING THE MINION IMAGE
      attachments: [
        {
          filename: "minion-hero.png",
          path: "http://gallery.yopriceville.com/var/resizes/Free-Clipart-Pictures/Cartoons-PNG/Minion_Large_Transparent_Cartoon_PNG_Image.png?m=1629830171", // Direct link to the Minion PNG
          cid: "minion-hero", // Matches the src="cid:minion-hero" in the HTML
        },
      ],
    };

    // let mailOptions = {
    //   from: process.env.APP_MAIL,
    //   to: user.email,
    //   subject: `Welcome to october work ${firstname+" "+lastname}`,
    //   text: "That was easy!",
    // };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        console.log("Email sent: " + info.response);
      }
    });
    res.status(201).send({
      message: "Account registered successfully",
      data: {
        firstname,
        lastname,
        email,
        password: user.password,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      res.status(400).send({
        message: "Account already exists",
      });
    } else {
      res.status(400).send({
        message: "Account creation failed",
      });
    }
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUser = await UserModel.findOne({ email }).select("+password");

    if (!isUser) {
      return res.status(400).send({
        message: "Invalid credentials",
      });
    }
    const isMatch = await bcrypt.compare(password, isUser.password);
    if (!isMatch) {
      return res.status(400).send({
        message: "Invalid credentials",
      });
    }
    const token = jwt.sign({ id: isUser._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });

    res.status(200).send({
      message: "Login successful",
      data: {
        email,
        firstname: isUser.firstname,
        lastname: isUser.lastname,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Login failed",
    });
  }
};

const fetchUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).send({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot fetch users at this time",
    });
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserModel.findById(id);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }
    res.status(200).send({
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot fetch user at this time",
    });
  }
};
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { firstname, lastname, email, password } = req.body;
  try {
    const user = await UserModel.findById(id);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }
    const saltround = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, saltround);
    user.firstname = firstname || user.firstname;
    user.lastname = lastname || user.lastname;
    user.email = email || user.email;
    user.password = hashedPassword || user.password;
    await user.save();
    res.status(200).send({
      message: "User updated successfully",
      data: {
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot update user at this time",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  fetchUsers,
  getUserById,
  updateUser,
};

