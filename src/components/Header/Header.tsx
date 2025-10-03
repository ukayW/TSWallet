import { MyAvatar } from '../UI/Avatar/MyAvatar';
import { StatisticsButton } from '../UI/StatisticsButton/StatisticsButton';
import styles from './Header.module.scss'

export const Header = () => {
	return (
		<div className={styles.root}>
			<MyAvatar/>
			<StatisticsButton/>
		</div>
			
		
	
);
};