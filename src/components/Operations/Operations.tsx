import styles from "./Operations.module.scss"

export const Operations = () => {
	return (
		<div className={styles.root}>
			<div className={styles.expenses}></div>
			<div className={styles.income}></div>
		</div>
	);
}