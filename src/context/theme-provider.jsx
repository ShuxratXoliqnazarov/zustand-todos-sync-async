import React, { useEffect, useState } from 'react'
import { ThemeContext } from './theme-context'

function ThemeProvider({ children }) {
	const [theme, setTheme] = useState('light')
	function toggleTheme() {
		setTheme(prev => (prev == 'light' ? 'dark' : 'light'))
	}

	useEffect(() => {
		document.body.className = theme
	}, [theme])
	return (
		<>
			<ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
		</>
	)
}

export default ThemeProvider
