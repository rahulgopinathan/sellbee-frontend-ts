import AuthForm from "../components/AuthForm/AuthForm";
import BrandPanel from "../components/BrandPanel/BrandPanel";
import styles from "./LandingPage.module.css";

export default function LandingPage() {
  return (
    <div className={styles.landingPageContainer}>
      <BrandPanel />
      <AuthForm />
    </div>
  );
}
