import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

/** @type {import('eslint').Linter.Config[]} */
export default [
	{
		ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
	},
	...nextCoreWebVitals,
	{
		rules: {
			'react-hooks/immutability': 'warn',
			'react-hooks/set-state-in-effect': 'warn',
			'react-hooks/refs': 'warn',
		},
	},
];
