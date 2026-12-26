import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import FormField from "./common/FormField";
import EmailLink from "./common/EmailLink";
import { site } from "../data/site";
import {
  emptyMessage,
  tidyMessage,
  validateMessage,
} from "../utils/contact-form";

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY; // v2 Checkbox key
const SEND_URL = "https://node-thebutterflymovement.vercel.app/send-email";

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "subject", label: "Subject", hint: "How can we help?" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "contactNumber",
    label: "Contact number",
    hint: "Include country code if outside the UK",
    type: "tel",
    autoComplete: "tel",
  },
  {
    name: "message",
    label: "Message",
    hint: "Tell us a little about your enquiry",
    rows: 6,
  },
];

// The standard box is 304px wide and does not fit the smallest phones.
const recaptchaSize = () =>
  window.matchMedia("(max-width: 359px)").matches ? "compact" : "normal";

export default function ContactForm() {
  const [values, setValues] = useState(emptyMessage);
  const [errors, setErrors] = useState({});
  const [token, setToken] = useState("");
  // "ready", "sending" or "sent"
  const [status, setStatus] = useState("ready");
  const [failure, setFailure] = useState("");
  const [recaptchaBlocked, setRecaptchaBlocked] = useState(!SITE_KEY);

  const formRef = useRef(null);
  const recaptchaRef = useRef(null);
  const recaptchaGroupRef = useRef(null);
  const thanksRef = useRef(null);

  // The form disappears once it is sent, so take focus to the thank you.
  useEffect(() => {
    if (status === "sent") thanksRef.current?.focus();
  }, [status]);

  const setError = (name, message) =>
    setErrors((current) => ({ ...current, [name]: message }));

  const onChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setError(name, undefined);
  };

  const focusFirstError = (found) => {
    const field = fields.find(({ name }) => found[name]);
    if (field) formRef.current.elements[field.name].focus();
    else recaptchaGroupRef.current?.focus();
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const message = tidyMessage(values);
    const found = validateMessage(message);
    if (!token) found.recaptcha = "Please confirm you are not a robot.";

    setErrors(found);
    setFailure("");
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(SEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...message, recaptchaToken: token }),
      });

      if (response.ok) {
        setValues(emptyMessage);
        setToken("");
        setStatus("sent");
        return;
      }

      const details = await response.json().catch(() => null);
      setFailure(
        typeof details?.message === "string"
          ? details.message
          : "Something went wrong at our end.",
      );
    } catch {
      setFailure("We couldn’t connect. Please check your internet connection.");
    }

    // A reCAPTCHA token only works once, so another try needs a new one.
    recaptchaRef.current?.reset();
    setToken("");
    setStatus("ready");
  };

  if (status === "sent") {
    return (
      <div>
        <h2 ref={thanksRef} tabIndex={-1} className="tbm-heading tbm-heading-minor">
          Thank you for contacting us
        </h2>
        <p className="tbm-prose mt-3">We’ll get back to you soon.</p>
        <button
          type="button"
          onClick={() => setStatus("ready")}
          className="tbm-button tbm-button-quiet mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <section aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading" className="tbm-heading tbm-heading-minor">
        Send us a message
      </h2>
      <p className="tbm-prose mt-3">
        Fill in the form below and we’ll reply as soon as possible. All fields
        are required.
      </p>

      <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-7 space-y-6">
        {fields.map((field) => (
          <FormField
            key={field.name}
            {...field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={onChange}
          />
        ))}

        <div
          ref={recaptchaGroupRef}
          role="group"
          aria-label="Security check"
          aria-describedby={errors.recaptcha ? "recaptcha-error" : undefined}
          tabIndex={-1}
        >
          {SITE_KEY && (
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={SITE_KEY}
              size={recaptchaSize()}
              asyncScriptOnLoad={({ errored }) =>
                setRecaptchaBlocked(Boolean(errored))
              }
              onChange={(value) => {
                setToken(value || "");
                setError("recaptcha", undefined);
              }}
              onExpired={() => {
                setToken("");
                setError("recaptcha", "reCAPTCHA expired. Please tick again.");
              }}
              onErrored={() => {
                setToken("");
                setError(
                  "recaptcha",
                  "The security check couldn’t connect. Please try again.",
                );
              }}
            />
          )}
          {recaptchaBlocked && (
            <p role="alert">
              The security check hasn’t loaded, so this form can’t be sent.
              Please email <EmailLink email={site.email} /> instead.
            </p>
          )}
          {errors.recaptcha && (
            <p id="recaptcha-error" className="tbm-error mt-1.5">
              {errors.recaptcha}
            </p>
          )}
        </div>

        <div role="alert" className="!mt-0">
          {failure && (
            <div className="tbm-error mt-6 border-l-4 border-current pl-4">
              <p>Your message was not sent. {failure}</p>
              <p className="font-normal text-ink">
                What you wrote is still here. Tick the security check again to
                retry, or email <EmailLink email={site.email} />.
              </p>
            </div>
          )}
        </div>

        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="tbm-button w-full sm:w-auto sm:min-w-48"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </form>
    </section>
  );
}
