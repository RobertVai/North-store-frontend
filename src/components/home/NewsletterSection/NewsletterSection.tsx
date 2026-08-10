import styles from "./NewsletterSection.module.css";

const NewsletterSection = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section
      className={styles["newsletter-section"]}
      aria-labelledby="newsletter-title"
    >
      <div className={styles["newsletter-content"]}>
        <p className={styles["newsletter-eyebrow"]}>NØRTH Newsletter</p>

        <h2 className={styles["newsletter-title"]} id="newsletter-title">
          Early access
          <br />
          to every drop.
        </h2>

        <p className={styles["newsletter-description"]}>
          New releases, restocks and private offers. No noise. Just NØRTH.
        </p>

        <form className={styles["newsletter-form"]} onSubmit={handleSubmit}>
          <label
            className={styles["visually-hidden"]}
            htmlFor="newsletter-email"
          >
            Email address
          </label>

          <input
            className={styles["newsletter-input"]}
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="Email address"
            autoComplete="email"
            required
          />

          <button className={styles["newsletter-button"]} type="submit">
            Join
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;
