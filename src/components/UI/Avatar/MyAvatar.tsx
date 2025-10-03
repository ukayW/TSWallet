import { Avatar } from "@base-ui-components/react/avatar";
import styles from "./MyAvatar.module.scss"
export const MyAvatar = () => {
	return (
		<div className={styles.root}>
			<Avatar.Root>
				<Avatar.Image
					src="/src/assets/images/efd2118c3ac4271b168cab28c7f09487.jpg" 
					width="48"
					height="48"
					className={styles.avatar}/>
				<Avatar.Fallback>UK</Avatar.Fallback>
			</Avatar.Root>
			<div className="info">
				<h4>Timofey</h4>
				<h4>Proskuryakov</h4>
			</div>
		</div>

	);
}