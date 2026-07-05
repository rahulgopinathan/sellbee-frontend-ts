import { APP_BRANDING, TROBLE_LOGIN_TEXT } from "../../../../shared/constants";
import sellbyIcon from "../../../../shared/assets/app-icon.png";
import styles from "./BrandPanel.module.css";

export default function BrandPanel() {
  return (
    <div className={styles.brandPanel}>
      <img src={sellbyIcon} className={styles.iconImage} alt="logo" />
      <p className={styles.appBranding}>{APP_BRANDING}</p>
      <a
        className={styles.troubleShooting}
        href="https://www.sellbee.io"
        target="_blank"
      >
        {TROBLE_LOGIN_TEXT}
      </a>
    </div>
  );
}
