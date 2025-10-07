import feedback_bg from "@/assets/images/feedback-image.jpg";

export const feedbackData = {
  title: "Drop Us a Line",
  buttonText: "Let's Talk",
  buttonLink: "/contact",
  backgroundImage: feedback_bg,
};

export const contactFormData = {
  title: "Get In Touch",
  subtitle: "Ready to Transform Your Space?",
  description: "Let's discuss your project and bring your vision to life. Our team is here to help you create the perfect environment.",
  fields: [
    {
      id: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
      required: true,
    },
    {
      id: "email",
      label: "Email Address",
      type: "email",
      placeholder: "Enter your email address",
      required: true,
    },
    {
      id: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "Enter your phone number",
      required: false,
    },
    {
      id: "subject",
      label: "Subject",
      type: "text",
      placeholder: "What's this about?",
      required: true,
    },
    {
      id: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Tell us about your project...",
      required: true,
    },
  ],
};
