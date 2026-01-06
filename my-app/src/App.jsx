import { useState } from 'react';
import styles from './App.css';

export const App = () => {
	const [value, setValue] = useState(true); //('')
	const [list, setList] = useState([]);
	const [error, setError] = useState('');

	const isValueVaild = Boolean(value.length >= 3);

	const onInputButtonClick = () => {
		const promptValue = prompt('Введите значение');
		if (promptValue.length < 3) {
			setError('Введенное значение должно содержать минимум 3 символа');
		} else {
			setValue(promptValue);
			setError('');
		}
	};

	const onAddButtonClick = () => {
		if (isValueVaild) {
			setList((updatedList) => [...updatedList, { id: Date.now(), value: value }]);
			setError('');
			setValue('');
		}
	};

	return (
		<div className="app">
			<h1 className={styles['page-heading']}>Ввод значения</h1>
			<p className={styles['no-margin-text']}>
				Текущее значение <code>value</code>: "
				<output className={styles['current-value']}>{value}</output>"
			</p>
			{error !== '' && <div className="error">{error}</div>}
			<div className={styles['buttons-container']}>
				<button className="button" onClick={onInputButtonClick}>
					Ввести новое
				</button>
				<button
					className="button"
					disabled={!isValueVaild}
					onClick={onAddButtonClick}
				>
					Добавить в список
				</button>
			</div>
			<div className={styles['list-container']}>
				<h2 className={styles['list-heading']}>Список:</h2>
				{list.length > 0 ? (
					<ul className="list">
						{list.map((item) => (
							<li className={styles['list-item']} key={item.id}>
								{item.value}
							</li>
						))}
					</ul>
				) : (
					<p className={styles['no-margin-text']}>Нет добавленных элементов</p>
				)}
			</div>
		</div>
	);
};
