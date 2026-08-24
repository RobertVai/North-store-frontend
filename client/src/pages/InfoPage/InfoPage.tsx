import { Link, useLocation } from "react-router";
import Container from "../../components/common/Container/Container";
import { infoPageContent } from "../../content/infoPageContent";
import { paths } from "../../router/paths";
import styles from "./InfoPage.module.css";

const InfoPage = () => {
  const location = useLocation();
  const content = infoPageContent[location.pathname];

  if (!content) {
    return null;
  }

  return (
    <main className={styles["info-page"]}>
      <Container>
        <header className={styles["page-header"]}>
          <p className={styles["page-eyebrow"]}>{content.eyebrow}</p>

          <div className={styles["heading-row"]}>
            <h1>{content.title}</h1>

            <div className={styles["header-copy"]}>
              <p>{content.introduction}</p>

              {content.updated && <span>{content.updated}</span>}
            </div>
          </div>
        </header>

        <div className={styles["page-layout"]}>
          <nav className={styles["section-navigation"]} aria-label="On this page">
            <p>On this page</p>

            <ol>
              {content.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#section-${index + 1}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles["sections-list"]}>
            {content.sections.map((section, index) => (
              <section
                className={styles["content-section"]}
                id={`section-${index + 1}`}
                key={section.title}
              >
                <div className={styles["section-heading"]}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h2>{section.title}</h2>
                </div>

                <div className={styles["section-body"]}>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {section.items && (
                    <ul>
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className={styles["table-wrapper"]}>
                      <table>
                        <caption>{section.table.caption}</caption>
                        <thead>
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} scope="col">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join("-")}>
                              {row.map((cell, cellIndex) =>
                                cellIndex === 0 ? (
                                  <th key={cell} scope="row">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={`${cell}-${cellIndex}`}>{cell}</td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.link && (
                    <a className={styles["contact-link"]} href={section.link.href}>
                      {section.link.label}
                    </a>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>

        <aside className={styles["help-card"]}>
          <div>
            <p>Still looking for an answer?</p>
            <h2>We’re here to help.</h2>
          </div>

          <div className={styles["help-links"]}>
            {location.pathname !== paths.info.contact && (
              <Link to={paths.info.contact}>Contact</Link>
            )}

            <Link to={paths.shop.root}>Continue shopping</Link>
          </div>
        </aside>
      </Container>
    </main>
  );
};

export default InfoPage;
