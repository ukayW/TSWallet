import styles from "./AddButton.module.scss"

export const AddButton = () => {
	return (
		<div className={styles.root}>
			<div className={styles.button}>+</div>
		</div>
	);
}