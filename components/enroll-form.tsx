"use client";

import { useEffect, useRef, useState } from "react";
import { COURSE_EVENT } from "@/components/course-button";
import { courses } from "@/lib/data";
import { waLink } from "@/lib/site";

const courseOptions = [
  ...courses.map((course) => course.name),
  "Not sure — please guide me",
];

const timeOptions = [
  "Morning (7 – 10 AM)",
  "Afternoon (12 – 4 PM)",
  "Evening (4 – 7 PM)",
  "Any time works",
];

type Errors = { name?: string; phone?: string };
type Success = { name: string; url: string };

export function EnrollForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(courseOptions[0]);
  const [time, setTime] = useState(timeOptions[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState<Success | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onCourse = (event: Event) => {
      const value = (event as CustomEvent<string>).detail;
      if (value) {
        setCourse(value);
        setSuccess(null);
        window.setTimeout(() => {
          nameRef.current?.focus({ preventScroll: true });
        }, 500);
      }
    };
    window.addEventListener(COURSE_EVENT, onCourse);
    return () => window.removeEventListener(COURSE_EVENT, onCourse);
  }, []);

  function validate() {
    const nextErrors: Errors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);
    if (!validate()) return;

    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    const text =
      "Namaste Shiv Shakti Driving School! 🙏\n\n" +
      `Name: ${name.trim()}\n` +
      `Mobile: ${cleanPhone}\n` +
      `Course: ${course}\n` +
      `Preferred time: ${time}` +
      (message.trim() ? `\nNote: ${message.trim()}` : "") +
      "\n\nMujhe free trial class book karni hai.";

    const url = waLink(text);
    const win = window.open(url, "_blank", "noopener");
    setSuccess({ name: name.trim(), url });

    if (!win) window.location.href = url;

    setName("");
    setPhone("");
    setCourse(courseOptions[0]);
    setTime(timeOptions[0]);
    setMessage("");
  }

  return (
    <form id="enrollForm" onSubmit={handleSubmit} noValidate>
      <h3>Enquiry form</h3>
      <p className="formcard__sub">Takes 30 seconds · we reply on WhatsApp</p>

      <div className="field">
        <label htmlFor="fname">
          Your name <span aria-hidden="true">*</span>
        </label>
        <input
          id="fname"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Rahul Vyas"
          required
          ref={nameRef}
          value={name}
          className={errors.name ? "is-bad" : undefined}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "fname-error" : undefined}
          onChange={(event) => {
            setName(event.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
        />
        <small className="err" id="fname-error">
          {errors.name ?? ""}
        </small>
      </div>

      <div className="field">
        <label htmlFor="fphone">
          Mobile number <span aria-hidden="true">*</span>
        </label>
        <input
          id="fphone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="10-digit mobile number"
          required
          value={phone}
          className={errors.phone ? "is-bad" : undefined}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "fphone-error" : undefined}
          onChange={(event) => {
            setPhone(event.target.value.replace(/[^\d\s+-]/g, "").slice(0, 14));
            if (errors.phone) {
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
        />
        <small className="err" id="fphone-error">
          {errors.phone ?? ""}
        </small>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="fcourse">Course</label>
          <select
            id="fcourse"
            name="course"
            value={course}
            onChange={(event) => setCourse(event.target.value)}
          >
            {courseOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="ftime">Preferred time</label>
          <select
            id="ftime"
            name="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          >
            {timeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="fmsg">
          Anything we should know? <small>(optional)</small>
        </label>
        <textarea
          id="fmsg"
          name="message"
          rows={3}
          placeholder="e.g. I am a complete beginner, need a lady trainer"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <button type="submit" className="btn btn--primary btn--full">
        Send enquiry on WhatsApp
      </button>
      <p className="formcard__privacy">
        We only use your number to reply about admissions. Never shared.
      </p>
      {success && (
        <p className="formcard__ok" id="formOk">
          Thank you, {success.name}! Your enquiry is ready in WhatsApp — press
          send and we will reply shortly.{" "}
          <a href={success.url} target="_blank" rel="noopener">
            Tap here if WhatsApp did not open.
          </a>
        </p>
      )}
    </form>
  );
}
