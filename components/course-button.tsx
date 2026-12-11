"use client";

import type { ReactNode } from "react";

export const COURSE_EVENT = "course-select";

type CourseButtonProps = {
  course: string;
  children: ReactNode;
};

export function CourseButton({ course, children }: CourseButtonProps) {
  return (
    <a
      href="#enroll"
      className="btn btn--dark btn--full"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent<string>(COURSE_EVENT, { detail: course }),
        );
      }}
    >
      {children}
    </a>
  );
}
