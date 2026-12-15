import styles from "@/app/ui/info-box-container.module.scss";

export default function InfoBoxContainer(props) {
    return (
        <div className={styles.infoBoxContainer}>
            {props.children}
        </div>
    )
}