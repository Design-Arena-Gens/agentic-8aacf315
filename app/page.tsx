/* eslint-disable react/no-unescaped-entities */
"use client";

import { FormEvent, useMemo, useState } from "react";
import styles from "./page.module.css";
import {
  GeneratedContent,
  generateContent,
  parseOutline,
  parseSecondaryKeywords
} from "./lib/contentGenerator";

const defaultOutline = [
  "Understand the search intent behind the topic",
  "Map the structure and narrative flow",
  "Draft copy with a trustworthy voice",
  "Polish the piece for on-page SEO and readability",
  "Plan distribution and post-publish improvements"
].join("\n");

const defaultSecondaryKeywords = [
  "human seo writing",
  "reader-first content",
  "natural keyword placement",
  "search intent research"
].join(", ");

export default function Home() {
  const [primaryKeyword, setPrimaryKeyword] = useState("human-written SEO content");
  const [secondaryInput, setSecondaryInput] = useState(defaultSecondaryKeywords);
  const [outlineInput, setOutlineInput] = useState(defaultOutline);
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    const outline = parseOutline(outlineInput);
    const secondaryKeywords = parseSecondaryKeywords(secondaryInput);
    const generated = generateContent({
      primaryKeyword,
      secondaryKeywords,
      outline
    });
    setResult(generated);
    setSubmitting(false);
  };

  const metaTitleCount = useMemo(() => result?.metaTitle.length ?? 0, [result]);
  const metaDescriptionCount = useMemo(() => result?.metaDescription.length ?? 0, [result]);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>Human-Style SEO Article Builder</h1>
        <p>
          Plug in your primary keyword, supporting terms, and outline. Get a human-friendly draft that
          treats SEO as a subtle finishing touch.
        </p>
      </section>

      <section className={styles.grid}>
        <form className={styles.panel} onSubmit={handleSubmit}>
          <h2>Your brief</h2>
          <div className={styles.field}>
            <label htmlFor="primaryKeyword">Primary keyword</label>
            <input
              id="primaryKeyword"
              name="primaryKeyword"
              value={primaryKeyword}
              onChange={(event) => setPrimaryKeyword(event.target.value)}
              placeholder="e.g. sustainable fashion content"
              required
            />
            <small>Used once in the meta title, H1, meta description, and introduction.</small>
          </div>

          <div className={styles.field}>
            <label htmlFor="secondaryKeywords">Secondary keywords</label>
            <textarea
              id="secondaryKeywords"
              name="secondaryKeywords"
              rows={4}
              value={secondaryInput}
              onChange={(event) => setSecondaryInput(event.target.value)}
              placeholder="Separate per line or comma"
            />
            <small>Sprinkled naturally through the piece only when relevant.</small>
          </div>

          <div className={styles.field}>
            <label htmlFor="outline">Content outline</label>
            <textarea
              id="outline"
              name="outline"
              rows={8}
              value={outlineInput}
              onChange={(event) => setOutlineInput(event.target.value)}
              placeholder="One section per line"
              required
            />
            <small>Sections are used verbatim as H2 headings in the final draft.</small>
          </div>

          <button className={styles.submit} type="submit" disabled={submitting}>
            {submitting ? "Crafting…" : "Generate content"}
          </button>
        </form>

        <aside className={styles.panel}>
          <h2>How this draft helps</h2>
          <p>
            The copy keeps sentences short, flows like a seasoned editor&apos;s work, and avoids the
            robotic cadence of typical AI text. It weaves each section together so the outline feels like
            a narrative instead of a checklist.
          </p>
        </aside>
      </section>

      <section className={styles.results}>
        {result ? (
          <>
            <div className={styles.resultBlock}>
              <div className={styles.metaBar}>
                <span>Meta title · {metaTitleCount} characters</span>
              </div>
              <h3>{result.metaTitle}</h3>
            </div>
            <div className={styles.resultBlock}>
              <div className={styles.metaBar}>
                <span>H1 heading</span>
              </div>
              <h3>{result.h1}</h3>
            </div>
            <div className={styles.resultBlock}>
              <div className={styles.metaBar}>
                <span>Meta description · {metaDescriptionCount} characters</span>
              </div>
              <p>{result.metaDescription}</p>
            </div>
            <div className={styles.resultBlock}>
              <div className={styles.metaBar}>
                <span>Introduction</span>
              </div>
              <div className={styles.contentArea}>
                {result.introduction.map((paragraph, index) => (
                  <p key={`intro-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
            <article className={styles.resultBlock}>
              <div className={styles.metaBar}>
                <span>Main body</span>
              </div>
              <div className={styles.contentArea}>
                {result.sections.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((copy, index) => (
                      <p key={`${section.heading}-para-${index}`}>{copy}</p>
                    ))}
                    {section.bullets ? (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={`${section.heading}-bullet-${bullet}`}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>
            </article>
            <div className={styles.resultBlock}>
              <div className={styles.metaBar}>
                <span>Conclusion</span>
              </div>
              <div className={styles.contentArea}>
                {result.conclusion.map((paragraph, index) => (
                  <p key={`conclusion-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className={styles.placeholder}>
            Fill in the brief and click generate to see a ready-to-edit draft that puts human tone first
            and SEO second.
          </div>
        )}
      </section>
    </main>
  );
}
