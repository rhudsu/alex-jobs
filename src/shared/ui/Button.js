import styles from "./Button.module.css";

export function Button({ variante = "primario", className = "", type = "button", ...props }) {
  return <button type={type} className={`${styles.botao} ${styles[variante]} ${className}`} {...props} />;
}
