export const emptyMessage = {
  name: "",
  subject: "",
  email: "",
  contactNumber: "",
  message: "",
};

/**
 * What gets checked and sent: no stray spaces, and a phone number reduced to
 * its digits, so "+44 7700 900000" is accepted as well as "07700900000".
 */
export const tidyMessage = (values) => ({
  name: values.name.trim(),
  subject: values.subject.trim(),
  email: values.email.trim(),
  contactNumber: values.contactNumber.replace(/[\s()+.-]/g, ""),
  message: values.message.trim(),
});

/** Takes a tidied message. Returns an error for each field that needs one. */
export const validateMessage = (values) => {
  const errors = {};

  if (!values.name) errors.name = "Name is required.";
  if (!values.subject) errors.subject = "Subject is required.";

  if (!values.email) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.contactNumber) {
    errors.contactNumber = "Contact number is required.";
  } else if (!/^\d{10,15}$/.test(values.contactNumber)) {
    errors.contactNumber = "Contact number should contain 10–15 digits.";
  }

  if (!values.message) errors.message = "Message is required.";

  return errors;
};
