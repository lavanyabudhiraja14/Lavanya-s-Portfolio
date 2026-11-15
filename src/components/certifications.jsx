
import "./Certifications.css";
import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import "./certifications.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

const certifications = [
  { title: "Automata and Computability", file: "/certifications/Coursera AUTOMATA .pdf" },
  { title: "Natural Language Processing using Python", file: "/certifications/nlp.pdf" },
  { title: "Operating Systems Fundamentals", file: "/certifications/Coursera OS certificate.pdf" },
  { title: "Google Cloud Fundamentals", file: "/certifications/googlecloud.pdf" },
  { title: "Google Cloud Hands-on Labs", file: "/certifications/googlecloud2.pdf" },
  { title: "Complete Japanese Course", file: "/certifications/jpn certificate.pdf" },
  { title: "Supervised Machine learning", file: "/certifications/ml1.pdf" },
  { title: "AWS Cloud foundations", file: "/certifications/aws1.pdf" },
  { title: "AWS Cloud security foundations", file: "/certifications/aws2.pdf" },

];

function PdfThumb({ file }) {
    const canvasRef = useRef(null);
    const [status, setStatus] = useState("loading");
  
    useEffect(() => {
      let cancelled = false;
      const task = pdfjsLib.getDocument({ url: encodeURI(file) });
  
      (async () => {
        try {
          const pdf = await task.promise;
          const page = await pdf.getPage(1);
          if (cancelled) return;
  
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: 1800 / base.width });
          const canvas = canvasRef.current;
          canvas.width = viewport.width;
          canvas.height = viewport.height;
  
          await page.render({
            canvasContext: canvas.getContext("2d"),
            viewport,
          }).promise;
  
          if (!cancelled) setStatus("ready");
        } catch (err) {
          console.error("PDF failed:", file, err);
          if (!cancelled) setStatus("error");
        }
      })();
  
      return () => {
        cancelled = true;
        task.destroy();
      };
    }, [file]);
  
    return (
      <>
        <canvas ref={canvasRef} className={status === "ready" ? "show" : ""} />
        {status === "loading" && <span className="thumb-msg">Loading…</span>}
        {status === "error" && <span className="thumb-msg">Preview unavailable</span>}
      </>
    );
  }
  
  export default function Certifications() {
    return (
      <section className="certifications-section" id="certifications">
        <h2>Certifications</h2>
  
        <div className="certifications-scroll">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={encodeURI(cert.file)}
              target="_blank"
              rel="noreferrer"
              className="certificate-card"
              title={`Open ${cert.title}`}
            >
              <div className="certificate-thumb">
                <PdfThumb file={cert.file} />
              </div>
              
            </a>
          ))}
        </div>
      </section>
    );
  }