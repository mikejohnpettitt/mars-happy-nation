import styles from "@/app/ui/info-box-container.module.scss";

export default function InfoBox({title, description, children}) {
    return (
        <div className={styles.infoBox}>
            <h2>{title}</h2>
            <div>{description}</div>
            <div>
                {children}
            </div>
        </div>
    )
}