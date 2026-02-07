import { useSelector } from "react-redux";
import { Button } from "@mui/material";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";

export default function RealTemplate1() {
  const resume = useSelector((state) => state.user.resumeData);
  const ref = useRef(null);

    const print = useReactToPrint({
    content: () => ref.current,
    documentTitle: `${resume.name || "Resume"}`
  });

  if (!resume || !resume.name) {
    return (
      <p style={{ textAlign: "center", marginTop: 50 }}>
        Please fill the resume form first.
      </p>
    );
  }



  return (
    <>
      {/* Resume */}
      <div
        ref={ref}
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: "25mm",
          margin: "auto",
          backgroundColor: "#fff",
          color: "#000",
          fontFamily: "Arial, sans-serif"
        }}
      >
        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <h1 style={{ margin: 0 }}>{resume.name}</h1>

          <p style={{ margin: "6px 0", fontSize: 14 }}>
            {resume.email} | {resume.mobile}
          </p>

          <p style={{ fontSize: 13 }}>
            {resume.github && <>GitHub: {resume.github} &nbsp;|&nbsp; </>}
            {resume.linkedIn && <>LinkedIn: {resume.linkedIn} &nbsp;|&nbsp; </>}
            {resume.portFolio && <>Portfolio: {resume.portFolio}</>}
          </p>
        </div>

        <Section title="Professional Summary">
          {resume.professional_summary}
        </Section>

        <Section title="Skills">
          {resume.skills}
        </Section>

        <Section title="Work Experience">
          {resume.work_experience}
        </Section>

        <Section title="Projects">
          {resume.projects}
        </Section>
      </div>

      {/* DOWNLOAD BUTTON */}
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <Button onClick={print} variant="contained">
          Download Resume (PDF)
        </Button>
      </div>
    </>
  );
}

/* REUSABLE SECTION COMPONENT */
function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3
        style={{
          borderBottom: "2px solid #000",
          paddingBottom: 4,
          marginBottom: 8,
          fontSize: 16
        }}
      >
        {title}
      </h3>
      <p style={{ fontSize: 14, lineHeight: 1.6 }}>
        {children}
      </p>
    </div>
  );
}
