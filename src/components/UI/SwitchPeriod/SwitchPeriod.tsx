import { useState } from "react";
import styles from "./SwitchPeriod.module.scss"

export const SwitchPeriod = () => {
	const date: Date = new Date();
	const currentMonth: number = date.getMonth() + 1;
	const currentYear: number = date.getFullYear();
	const months: string[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	const [month, setMonth] = useState(currentMonth);
	const [year, setYear] = useState(currentYear);
	const changePeriod = (x:number) => {
		if(month + x > 11) {
			setMonth(0);
			setYear(year + 1);
		}
		else if (month + x < 0) {
			setMonth(11);
			setYear(year - 1);
		}
		else setMonth(month + x);	 
	}
	return (
		<div className={styles.root}>
			<button onClick={()=> changePeriod(-1)}>
				&lt;
			</button>
			<span>{months[month]} {year}</span>
			<button onClick={()=> changePeriod(1)}>
				&gt;
			</button>
		</div>
	);
}