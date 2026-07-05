import styles from "./AuthForm.module.css";

export default function AuthForm() {
  return (
    <div className={styles["auth-form"]}>
      <form className={styles["auth-form-container"]}>
        <input
          className="auth-email-input"
          type="text"
          placeholder="User Email"
        />
        <input
          className="auth-password-input"
          type="password"
          placeholder="Password"
        />
        <button className="auth-btn" type="submit">
          Proceed
        </button>
      </form>
      <a
        className={styles.termsAndConditions}
        href="https://www.sellbee.io"
        target="_blank"
      >
        Terms and Conditions
      </a>
    </div>
  );
}
